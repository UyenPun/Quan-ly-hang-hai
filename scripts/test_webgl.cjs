const { spawn } = require('child_process');
const http = require('http');
const WebSocket = require('ws');

const chrome = spawn('google-chrome', [
  '--headless=new',
  '--no-sandbox',
  '--use-gl=angle',
  '--use-angle=swiftshader',
  '--remote-debugging-port=9240',
  'file:///home/uyentvp/Desktop/evondevKit/maritime-logistics-3d-wireframe.html'
]);

setTimeout(() => {
  http.get('http://127.0.0.1:9240/json', (res) => {
    let raw = '';
    res.on('data', c => raw += c);
    res.on('end', async () => {
      const tabs = JSON.parse(raw);
      const tab = tabs.find(t => t.url.includes('maritime-logistics-3d-wireframe.html'));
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

        const res = await send('Runtime.evaluate', {
          expression: `
            (() => {
              return {
                hasThree: typeof THREE !== 'undefined',
                hasScene: typeof scene !== 'undefined',
                childrenCount: typeof scene !== 'undefined' ? scene.children.length : 0,
                camPos: typeof camera !== 'undefined' ? { x: camera.position.x, y: camera.position.y, z: camera.position.z } : null
              };
            })()
          `,
          returnByValue: true
        });
        console.log('Scene check:', res.result.value);

        ws.close();
        chrome.kill();
      });
    });
  });
}, 1200);
