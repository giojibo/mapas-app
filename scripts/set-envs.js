const { writeFileSync, mkdirSync } = require('fs');
const path = require('path');

// Configura dotenv apuntando explícitamente a la raíz del proyecto
require('dotenv').config({
  path: path.resolve(__dirname, '../.env')
});

const targetPath = './src/environments/environment.ts';
const targetPathDev = './src/environments/environment.development.ts';

if (!process.env['MAPBOX_KEY']) {
  throw new Error('MAPBOX_KEY is not set in the .env file');
}

const envFileContent = `
export const environment = {
  mapboxKey: "${process.env['MAPBOX_KEY']}"
};
`;

// Rutas relativas a la ejecución del script
mkdirSync('../src/environments', { recursive: true });
writeFileSync(path.resolve(__dirname, '../' + targetPath), envFileContent);
writeFileSync(path.resolve(__dirname, '../' + targetPathDev), envFileContent);

console.log('✅ Archivos de entorno generados correctamente.');
