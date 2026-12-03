const http = require('http');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const server = http.createServer((req, res) => {
  let [urlPath, queryString] = req.url.split('?');
  if (urlPath === '/' || urlPath === '/index.html') {
    let content = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
    if (queryString === 'test=ead-locked') {
      content = content.replace('</body>', `
        <script>
          window.addEventListener('load', () => {
            localStorage.removeItem('ead_video_watched_video-uso-do-hotsales');
            setTimeout(() => {
              openVideoCategoriesModal('video-uso-do-hotsales');
            }, 300);
          });
        </script>
      </body>`);
    } else if (queryString === 'test=ead-unlocked') {
      content = content.replace('</body>', `
        <script>
          window.addEventListener('load', () => {
            localStorage.setItem('ead_video_watched_video-uso-do-hotsales', 'true');
            setTimeout(() => {
              openVideoCategoriesModal('video-uso-do-hotsales');
            }, 300);
          });
        </script>
      </body>`);
    } else if (queryString === 'test=ead-failed') {
      content = content.replace('</body>', `
        <script>
          window.addEventListener('load', () => {
            localStorage.setItem('ead_video_watched_video-uso-do-hotsales', 'true');
            openVideoCategoriesModal('video-uso-do-hotsales');
            setTimeout(() => {
              showEadResultState('video-uso-do-hotsales', false, 60, 6, 10, 'Carlos Eduardo');
            }, 500);
          });
        </script>
      </body>`);
    } else if (queryString === 'test=ead-passed') {
      content = content.replace('</body>', `
        <script>
          window.addEventListener('load', () => {
            localStorage.setItem('ead_video_watched_video-uso-do-hotsales', 'true');
            openVideoCategoriesModal('video-uso-do-hotsales');
            setTimeout(() => {
              showEadResultState('video-uso-do-hotsales', true, 90, 9, 10, 'Carlos Eduardo');
            }, 500);
          });
        </script>
      </body>`);
    }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    return res.end(content);
  }

  const filePath = path.join(__dirname, urlPath);
  if (fs.existsSync(filePath)) {
    const ext = path.extname(filePath);
    const contentTypes = {
      '.css': 'text/css; charset=utf-8',
      '.js': 'application/javascript; charset=utf-8',
      '.png': 'image/png',
      '.svg': 'image/svg+xml'
    };
    res.writeHead(200, { 'Content-Type': contentTypes[ext] || 'application/octet-stream' });
    res.end(fs.readFileSync(filePath));
  } else {
    res.writeHead(404);
    res.end('Not found');
  }
});

server.listen(8299, () => {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  try {
    console.log('Capturing ead-locked...');
    execSync(`"${edgePath}" --headless --disable-gpu --window-size=1280,900 --screenshot=screen-ead-locked.png --virtual-time-budget=2000 http://localhost:8299/?test=ead-locked`);

    console.log('Capturing ead-unlocked...');
    execSync(`"${edgePath}" --headless --disable-gpu --window-size=1280,900 --screenshot=screen-ead-unlocked.png --virtual-time-budget=2000 http://localhost:8299/?test=ead-unlocked`);

    console.log('Capturing ead-failed (retry state)...');
    execSync(`"${edgePath}" --headless --disable-gpu --window-size=1280,900 --screenshot=screen-ead-failed.png --virtual-time-budget=2000 http://localhost:8299/?test=ead-failed`);

    console.log('Capturing ead-passed (success state)...');
    execSync(`"${edgePath}" --headless --disable-gpu --window-size=1280,900 --screenshot=screen-ead-passed.png --virtual-time-budget=2000 http://localhost:8299/?test=ead-passed`);

    console.log('All EAD screenshots captured!');
  } catch (e) {
    console.error('Error during capture:', e);
  } finally {
    server.close();
  }
});
