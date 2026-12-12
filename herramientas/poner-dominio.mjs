// Uso (desde la carpeta del sitio): node herramientas/poner-dominio.mjs https://midominio.co
import fs from 'node:fs';
const nuevo = (process.argv[2] || '').replace(/\/+$/, '');
if (!/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}$/i.test(nuevo)) {
  console.error('Escribe el dominio completo, por ejemplo: https://midominio.co');
  process.exit(1);
}
let total = 0;
for (const f of ['index.html', 'despertar.html', 'privacidad.html', 'terminos.html', '404.html', 'robots.txt', 'sitemap.xml', 'llms.txt']) {
  const antes = fs.readFileSync(f, 'utf8');
  const partes = antes.split('https://TU-DOMINIO.example');
  if (partes.length > 1) fs.writeFileSync(f, partes.join(nuevo));
  total += partes.length - 1;
}
console.log(`Reemplazos: ${total}`);
