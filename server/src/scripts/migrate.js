import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { pool, query } from '../config/db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function runMigrations() {
  console.log('======================================================');
  console.log('  JJM Tecnologías Innovadoras - Ejecutor de Migraciones');
  console.log('======================================================\n');

  const migrationsDir = path.resolve(__dirname, '../../database/migrations');
  const seedsDir = path.resolve(__dirname, '../../database/seeds');

  try {
    // 1. Migraciones individuales ordenadas
    const migrationFiles = fs
      .readdirSync(migrationsDir)
      .filter((f) => f.endsWith('.sql') && !f.includes('initial_schema'))
      .sort();

    console.log(`[1/2] Ejecutando ${migrationFiles.length} migraciones modulares (1 por tabla)...`);

    for (const file of migrationFiles) {
      const filePath = path.join(migrationsDir, file);
      const sql = fs.readFileSync(filePath, 'utf8');
      await pool.query(sql);
      console.log(`  ✓ Tabla procesada: ${file}`);
    }

    console.log('\n[2/2] Ejecutando semillas modulares de datos...');
    const seedFiles = fs
      .readdirSync(seedsDir)
      .filter((f) => f.endsWith('.sql') && !f.includes('seed_data'))
      .sort();

    for (const file of seedFiles) {
      const filePath = path.join(seedsDir, file);
      const sql = fs.readFileSync(filePath, 'utf8');
      await pool.query(sql);
      console.log(`  ✓ Semilla aplicada: ${file}`);
    }

    console.log('\n======================================================');
    console.log('  Migraciones y semillas completadas con éxito.');
    console.log('======================================================');
  } catch (error) {
    console.error('\n[ERROR en migración]:', error.message);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

runMigrations();

