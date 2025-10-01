const http = require('http');
const fs = require('fs');
const path = require('path');

const home = fs.readFileSync('home.html');
const quem_somos = fs.readFileSync('quem_somos.html');
const fale_conosco = fs.readFileSync('fale_conosco.html');
const not_found_404 = fs.readFileSync('not_found_404.html');

const server = http.createServer((req, res) => {
  console.log('IP: ' + req.socket.remoteAddress);  // corrigi req.remoteAddress que é undefined
  console.log(req.url);

  const ext = path.extname(req.url);

  if (ext) {
    const filePath = '.' + req.url;

    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(404);
        res.end(not_found_404);
      } else {
        const contentType = getContentType(ext);
        res.writeHead(200, { 'Content-Type': contentType });
        res.end(data);
      }
    });

    return;  // MUITO IMPORTANTE: para não continuar e executar o switch
  }

  // Rotas fixas para páginas HTML
  switch (req.url) {
    case '/home':
    case '/':
      res.end(home);
      break;
    case '/quem_somos':
      res.end(quem_somos);
      break;
    case '/fale_conosco':
      res.end(fale_conosco);
      break;
    default:
      res.writeHead(404);
      res.end(not_found_404);
      break;
  }
});

function getContentType(ext) {
  switch (ext) {
    case '.png': return 'image/png';
    case '.jpg':
    case '.jpeg': return 'image/jpeg';
    case '.gif': return 'image/gif';
    case '.css': return 'text/css';
    case '.js': return 'application/javascript';
    case '.ico': return 'image/x-icon';
    default: return 'application/octet-stream';
  }
}

server.listen(3000, () => {
  console.log('*** Iniciando Aplicação Servidora ***');
  console.log('*** Digite CTRL+C para tirar o servidor do ar! ***');
});
