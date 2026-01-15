const fs = require('fs');
const { exec } = require('child_process');
require('dotenv').config();

const { DB_USER, DB_NAME } = process.env;

fs.readdir('db/backup', (_, files) => {
  const filename = files.sort()[files.length - 1];

  if (filename) {
    exec(
      `psql -U ${DB_USER}  -d ${DB_NAME} -f ./db/backup/${filename}`,
      (err, stdout, stderr) => {
        if (err) {
          console.error(err);
          return;
        }

        console.log(`stdout: ${stdout}`);
        console.log(`stderr: ${stderr}`);
      },
    );
  }
});
