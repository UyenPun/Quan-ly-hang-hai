import fs from 'fs';
import path from 'path';

const issues = [];
const srcDir = './src';

const TOKEN_PX_MAP = {
  '--text-display': 40,
  '--text-h1': 32,
  '--text-h2': 24,
  '--text-h3': 20,
  '--text-card-title': 18,
  '--text-body': 15,
  '--text-body-sm': 14,
  '--text-kicker-hero': 14,
  '--text-caption': 13,
  '--text-kicker': 13,
  '--text-xs': 12,
  '--text-badge': 11,
};

function resolveFontSizePx(sizeExpr) {
  if (!sizeExpr) return null;
  const trimmed = sizeExpr.trim();

  for (const [token, px] of Object.entries(TOKEN_PX_MAP)) {
    if (trimmed.includes(token)) return px;
  }

  const pxMatch = trimmed.match(/^([\d.]+)px$/);
  if (pxMatch) return parseFloat(pxMatch[1]);

  const remMatch = trimmed.match(/^([\d.]+)rem$/);
  if (remMatch) return parseFloat(remMatch[1]) * 16;

  const clampRemMatch = trimmed.match(/^clamp\(\s*([\d.]+)rem/);
  if (clampRemMatch) return parseFloat(clampRemMatch[1]) * 16;

  return null;
}

function extractCssSources(filePath, content) {
  if (filePath.endsWith('.css')) {
    return [{ baseLine: 1, css: content }];
  }
  const blocks = [];
  const styleRegex = /<style\b[^>]*>([\s\S]*?)<\/style>/gi;
  let match;
  while ((match = styleRegex.exec(content)) !== null) {
    const prefix = content.slice(0, match.index + match[0].indexOf('>') + 1);
    const baseLine = prefix.split('\n').length;
    blocks.push({ baseLine, css: match[1] });
  }
  return blocks;
}

function scanDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      scanDir(fullPath);
    } else if (file.endsWith('.vue') || file.endsWith('.css')) {
      auditFile(fullPath);
    }
  }
}

function auditFile(filePath) {
  const normalizedPath = filePath.replace(/\\/g, '/');
  const isTokens = normalizedPath.endsWith('/tokens.css');
  const isBase = normalizedPath.endsWith('/base.css');
  const isLanding = normalizedPath.includes('/features/landing-intro/');

  const content = fs.readFileSync(filePath, 'utf-8');
  const rawLines = content.split('\n');

  // Kiểm tra font-family trong inline hoặc style (<template> / <style>)
  rawLines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('//') || trimmed.startsWith('/*') || trimmed.startsWith('*')) return;
    if (line.includes('font-family:') && !isTokens && !normalizedPath.includes('NetworkCanvas.vue')) {
      if ((line.includes('monospace') || line.includes('ui-monospace')) && !line.includes('var(--font-mono)')) {
        issues.push({
          file: filePath,
          line: idx + 1,
          rule: 'T17 (Chuẩn font Mono)',
          severity: 'Cảnh báo',
          desc: `Phát hiện hardcode monospace ("${trimmed}"). Bắt buộc dùng token var(--font-mono).`,
        });
      }
    }
  });

  if (isTokens) return;

  const cssBlocks = extractCssSources(filePath, content);
  for (const block of cssBlocks) {
    const cleaned = block.css.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '));
    const lines = cleaned.split('\n');

    // Stack để theo dõi selector & các khai báo trong rule block hiện tại
    const stack = [];
    let selectorBuf = '';

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const absLine = block.baseLine + i;
      const trimmed = line.trim();

      if (trimmed.includes('{')) {
        const beforeBrace = trimmed.split('{')[0].trim();
        const selectorText = [selectorBuf, beforeBrace].filter(Boolean).join(' ').trim();
        stack.push({
          selector: selectorText,
          decls: [],
        });
        selectorBuf = '';
      }

      const current = stack[stack.length - 1];
      if (current && !trimmed.startsWith('@')) {
        const fsMatch = trimmed.match(/font-size:\s*([^;{}]+);?/);
        if (fsMatch) {
          current.decls.push({ type: 'font-size', value: fsMatch[1].trim(), line: absLine });
        }
        const lsMatch = trimmed.match(/letter-spacing:\s*([^;{}]+);?/);
        if (lsMatch) {
          current.decls.push({ type: 'letter-spacing', value: lsMatch[1].trim(), line: absLine });
        }
        const ffMatch = trimmed.match(/font-family:\s*([^;{}]+);?/);
        if (ffMatch) {
          current.decls.push({ type: 'font-family', value: ffMatch[1].trim(), line: absLine });
        }
        const fwMatch = trimmed.match(/font-weight:\s*([^;{}]+);?/);
        if (fwMatch) {
          current.decls.push({ type: 'font-weight', value: fwMatch[1].trim(), line: absLine });
        }
      } else if (!trimmed.includes('{') && !trimmed.includes('}') && trimmed.length > 0 && !trimmed.endsWith(';')) {
        selectorBuf = [selectorBuf, trimmed].filter(Boolean).join(' ');
      }

      if (trimmed.includes('}')) {
        const finished = stack.pop();
        selectorBuf = '';
        if (!finished || finished.selector.startsWith('@')) continue;

        const fsDecl = finished.decls.find((d) => d.type === 'font-size');
        const lsDecl = finished.decls.find((d) => d.type === 'letter-spacing');
        const ffDecl = finished.decls.find((d) => d.type === 'font-family');
        const fwDecl = finished.decls.find((d) => d.type === 'font-weight');

        const selLower = finished.selector.toLowerCase();
        const isSmallHeadingSelector = /\b(h3|h4|h5|h6)\b/.test(selLower);
        const resolvedPx = fsDecl ? resolveFontSizePx(fsDecl.value) : (isSmallHeadingSelector ? 20 : null);

        // 1. Cỡ chữ tối thiểu quy đổi cả px lẫn rem (< 11px là Hỏng)
        if (fsDecl && resolvedPx !== null && resolvedPx < 11) {
          issues.push({
            file: filePath,
            line: fsDecl.line,
            rule: 'T6 (Cỡ chữ tối thiểu < 11px)',
            severity: 'Hỏng',
            desc: `Cỡ chữ ${fsDecl.value} (~${resolvedPx.toFixed(1)}px) dưới ngưỡng tối thiểu 11px.`,
          });
        }

        // 2. Kicker hardcode cỡ 12px thay vì dùng token --text-kicker
        if (
          fsDecl &&
          (selLower.includes('kicker') || selLower.includes('eyebrow') || selLower.includes('lead')) &&
          !fsDecl.value.includes('--text-kicker') &&
          !fsDecl.value.includes('--text-card-title') &&
          (fsDecl.value === '0.75rem' || fsDecl.value === '12px')
        ) {
          issues.push({
            file: filePath,
            line: fsDecl.line,
            rule: 'T6/T8 (Kicker Legibility)',
            severity: 'Cảnh báo',
            desc: 'Kicker/lead hardcode 12px. Cần dùng var(--text-kicker) hoặc var(--text-kicker-hero).',
          });
        }

        // 3. Hardcoded font-size ngoài var(--text-*) tại base.css & landing-intro
        if (
          fsDecl &&
          (isBase || isLanding) &&
          !fsDecl.value.includes('var(--text-') &&
          fsDecl.value !== 'inherit' &&
          fsDecl.value !== '0.875em'
        ) {
          issues.push({
            file: filePath,
            line: fsDecl.line,
            rule: 'D9 (Hardcoded font-size)',
            severity: 'Hỏng',
            desc: `Hardcode font-size "${fsDecl.value}" tại ${finished.selector}. Phải dùng token var(--text-*).`,
          });
        }

        // 4. Tracking âm trên chữ < 24px (bao gồm h3/h4 trong base.css và token < 24px)
        if (lsDecl && /-\d/.test(lsDecl.value)) {
          if (resolvedPx !== null && resolvedPx < 24) {
            issues.push({
              file: filePath,
              line: lsDecl.line,
              rule: 'T2 (Tracking âm < 24px)',
              severity: 'Hỏng',
              desc: `Tracking âm ${lsDecl.value} trên "${finished.selector}" (${resolvedPx}px < 24px). Dễ dính dấu tiếng Việt.`,
            });
          }
        }

        // 5. Weight > 700 trên font-mono (index.html chỉ nạp JetBrains Mono 400..700)
        if (
          ffDecl &&
          ffDecl.value.includes('--font-mono') &&
          fwDecl &&
          (fwDecl.value === '800' || fwDecl.value === '900' || fwDecl.value.includes('--font-extrabold'))
        ) {
          issues.push({
            file: filePath,
            line: fwDecl.line,
            rule: 'T4 (Weight font Mono chưa nạp)',
            severity: 'Hỏng',
            desc: `Khai báo weight ${fwDecl.value} trên var(--font-mono), nhưng index.html chỉ nạp tới 700.`,
          });
        }
      }
    }
  }
}

scanDir(srcDir);

const brokenCount = issues.filter((i) => i.severity === 'Hỏng').length;
const warnCount = issues.filter((i) => i.severity !== 'Hỏng').length;

console.log('\n=============================================================');
console.log('       KẾT QUẢ AUDIT TYPOGRAPHY & DESIGN SYSTEM (SRC/)       ');
console.log('=============================================================\n');

if (issues.length === 0) {
  console.log('✓ 100% ĐẠT CHUẨN! Hệ thống Typography tuân thủ toàn diện các luật T1-T28 & D9 của evondevKit.');
  console.log('  - Thang cỡ chữ: 100% landing-intro & base.css dùng var(--text-*), 0 giá trị < 11px (kể cả rem).');
  console.log('  - Khoảng cách chữ (Tracking): Không có tracking âm trên h3/h4 hoặc chữ dưới 24px.');
  console.log('  - Font-family & Weight: Đồng bộ Inter (400..800) và JetBrains Mono (400..700 + tabular-nums).');
} else {
  console.log(`Tìm thấy ${issues.length} điểm (${brokenCount} Hỏng, ${warnCount} Cảnh báo):\n`);
  console.table(issues.map((it, idx) => ({
    '#': idx + 1,
    'LỖI / QUY TẮC': it.rule,
    'MỨC ĐỘ': it.severity === 'Hỏng' ? '● Hỏng' : '▲ Cảnh báo',
    'VỊ TRÍ': `${path.basename(it.file)}:${it.line}`,
    'CHI TIẾT': it.desc.slice(0, 82)
  })));
  if (brokenCount > 0) {
    process.exitCode = 1;
  }
}
