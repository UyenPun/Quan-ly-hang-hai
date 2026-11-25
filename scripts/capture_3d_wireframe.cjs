const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const WebSocket = require('ws');

const ARTIFACTS_DIR = '/home/uyentvp/.gemini/antigravity/brain/37098c93-b387-496e-aea4-8dae2bbabccc';
const TARGET_URL = 'file:///home/uyentvp/Desktop/evondevKit/maritime-logistics-3d-wireframe.html';

const chrome = spawn('google-chrome', [
  '--headless=new',
  '--no-sandbox',
  '--use-gl=angle',
  '--use-angle=swiftshader',
  '--window-size=1440,960',
  '--remote-debugging-port=9232',
  TARGET_URL
]);

setTimeout(() => {
  http.get('http://127.0.0.1:9232/json', (res) => {
    let raw = '';
    res.on('data', c => raw += c);
    res.on('end', async () => {
      const tabs = JSON.parse(raw);
      const tab = tabs.find(t => t.url.includes('maritime-logistics-3d-wireframe.html'));
      if (!tab) {
        console.error('Tab not found');
        chrome.kill();
        return;
      }

      const ws = new WebSocket(tab.webSocketDebuggerUrl);
      ws.on('open', async () => {
        let msgId = 1;
        function send(method, params = {}) {
          return new Promise(resolve => {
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

        // Đợi Three.js khởi tạo & tải font
        await new Promise(r => setTimeout(r, 2200));

        // 1. Chụp Isometric tổng quan (Toàn cảnh 3 phân vùng A, Highway, B, C)
        console.log('Capturing Isometric full view...');
        await send('Runtime.evaluate', {
          expression: `
            switchView('iso', true);
          `
        });
        await new Promise(r => setTimeout(r, 600));
        let shot = await send('Page.captureScreenshot', { format: 'png' });
        fs.writeFileSync(`${ARTIFACTS_DIR}/screenshot_3d_wireframe_isometric.png`, Buffer.from(shot.data, 'base64'));

        // 2. Chuyển sang góc nhìn Zone A (Kho hàng nội địa)
        console.log('Switching to Zone A...');
        await send('Runtime.evaluate', {
          expression: `
            switchView('warehouse', true);
            goToStage(1, true);
          `
        });
        await new Promise(r => setTimeout(r, 600));
        shot = await send('Page.captureScreenshot', { format: 'png' });
        fs.writeFileSync(`${ARTIFACTS_DIR}/screenshot_3d_wireframe_warehouse.png`, Buffer.from(shot.data, 'base64'));

        // 3. Chuyển sang góc nhìn Lộ trình xe & Cổng cảng
        console.log('Switching to Transit & Port Gate...');
        await send('Runtime.evaluate', {
          expression: `
            switchView('transit', true);
            goToStage(5, true);
          `
        });
        await new Promise(r => setTimeout(r, 600));
        shot = await send('Page.captureScreenshot', { format: 'png' });
        fs.writeFileSync(`${ARTIFACTS_DIR}/screenshot_3d_wireframe_transit.png`, Buffer.from(shot.data, 'base64'));

        // 4. Chuyển sang góc nhìn Zone B (Cảng biển, Cẩu STS & Tàu container)
        console.log('Switching to Zone B...');
        await send('Runtime.evaluate', {
          expression: `
            switchView('port', true);
            goToStage(10, true);
          `
        });
        await new Promise(r => setTimeout(r, 600));
        shot = await send('Page.captureScreenshot', { format: 'png' });
        fs.writeFileSync(`${ARTIFACTS_DIR}/screenshot_3d_wireframe_port.png`, Buffer.from(shot.data, 'base64'));

        console.log('All 4 3D wireframe views captured successfully.');
        ws.close();
        chrome.kill();
      });
    });
  });
}, 1500);
