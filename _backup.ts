import { tables } from './prisma/seed/tables';
const { exec } = require('child_process');
require('dotenv').config();

const { DB_USER, DB_NAME, DB_PASSWORD } = process.env;
const folder = './db/backup';
const dateTime = new Date().toISOString();
const filename = `english_backup_${dateTime}`.replaceAll(':', '-');
const seedTables = tables.map((table) => '--table=public.' + table).join(' ');

exec(
  `pg_dump --no-owner --data-only --dbname=postgresql://${DB_USER}:${DB_PASSWORD}@localhost:5432/${DB_NAME} ${seedTables} > ${folder}/${filename}.sql`,
  (err, stdout, stderr) => {
    if (err) {
      console.error(err);
      return;
    }

    console.log(`stdout: ${stdout}`);
    console.log(`stderr: ${stderr}`);
  },
);
