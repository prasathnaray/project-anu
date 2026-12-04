const fs = require('node:fs');
const path = require('node:path');
const db = require('../utils/conn');

const mode = process.argv[2] || '--check';
const migrationPath = path.resolve(__dirname, '../migrations/20261204_cluster_tutor_work.sql');
const tables = ['cluster_tutors', 'cluster_volume_transforms'];

async function run() {
  if (!['--check', '--apply'].includes(mode)) throw new Error('Use --check or --apply.');
  const connection = await db.connect();
  try {
    const target = await connection.query('SELECT current_database() AS database, current_user AS db_user');
    console.log(`Database: ${target.rows[0].database}; user: ${target.rows[0].db_user}`);
    if (mode === '--apply') {
      await connection.query('BEGIN');
      try {
        await connection.query(fs.readFileSync(migrationPath, 'utf8'));
        await connection.query('COMMIT');
      } catch (error) {
        await connection.query('ROLLBACK');
        throw error;
      }
    }
    const result = await connection.query(
      `SELECT table_name FROM information_schema.tables
       WHERE table_schema = 'public' AND table_name = ANY($1::text[])`,
      [tables]
    );
    const present = new Set(result.rows.map((row) => row.table_name));
    for (const table of tables) console.log(`${table}: ${present.has(table) ? 'present' : 'missing'}`);
    if (mode === '--apply' && present.size !== tables.length) throw new Error('Migration verification failed.');
  } finally {
    connection.release();
    await db.end();
  }
}

run().catch((error) => {
  console.error('Cluster tutor migration failed:', error.code || error.message);
  process.exitCode = 1;
});
