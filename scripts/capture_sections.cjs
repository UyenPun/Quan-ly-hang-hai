const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const WebSocket = require('ws');

const ARTIFACTS_DIR = '/home/uyentvp/.gemini/antigravity/brain/37098c93-b387-496e-aea4-8dae2bbabccc';

const chrome = spawn('google-chrome', [
  '--headless',
  '--no-sandbox',
  '--disable-gpu',
  '--window-size=1440,960',
  '--remote-debugging-port=9228',
  'http://localhost:5173'
]);

setTimeout(() => {
  http.get('http://127.0.0.1:9228/json', (res) => {
    let raw = '';
    res.on('data', (c) => (raw += c));
    res.on('end', () => {
      const tabs = JSON.parse(raw);
      const tab = tabs.find((t) => t.url.includes('5173'));
      if (!tab) {
        chrome.kill();
        console.error('No tab found');
        return;
      }

      const ws = new WebSocket(tab.webSocketDebuggerUrl);
      ws.on('open', async () => {
        let msgId = 1;
        function send(method, params = {}) {
          return new Promise((resolve) => {
            const id = msgId++;
            const handler = (data) => {
              const r = JSON.parse(data);
              if (r.id === id) {
                ws.off('message', handler);
                resolve(r.result);
              }
            };
            ws.on('message', handler);
            ws.send(JSON.stringify({ id, method, params }));
          });
        }

        // Đợi Vue app mount hoàn chỉnh
        await new Promise((r) => setTimeout(r, 2000));

        const targets = [
          { id: 'challenges', file: 'screenshot_challenges.png' },
          { id: 'metrics', file: 'screenshot_metrics.png' },
          { id: 'testimonials', file: 'screenshot_testimonials.png' },
          { id: 'faq', file: 'screenshot_faq.png' }
        ];

        for (const target of targets) {
          console.log(`Scrolling to #${target.id}...`);
          const evalResult = await send('Runtime.evaluate', {
            expression: `(() => {
              const el = document.getElementById("${target.id}");
              if (el) {
                const y = el.getBoundingClientRect().top + window.pageYOffset - 75;
                window.scrollTo(0, y);
                return { found: true, y: y, pageY: window.pageYOffset };
              }
              return { found: false };
            })()`,
            returnByValue: true
          });
          console.log(`Result for #${target.id}:`, evalResult.result.value);

          // Chờ sau khi cuộn để IntersectionObserver update waypoint active state
          await new Promise((r) => setTimeout(r, 800));

          const shot = await send('Page.captureScreenshot', { format: 'png' });
          const outPath = `${ARTIFACTS_DIR}/${target.file}`;
          fs.writeFileSync(outPath, Buffer.from(shot.data, 'base64'));
          console.log(`Saved ${target.file}`);
        }

        ws.close();
        chrome.kill();
        console.log('All screenshots captured successfully.');
      });
    });
  });
}, 1500);
