const fs = require('fs');

export class AppLogger {
  private today = new Date().toISOString();
  private file = './db/logs/' + this.today.slice(0, 10) + '.log';

  method(message: string) {
    fs.promises.appendFile(
      this.file,
      '\n' + this.today + ' - ' + message + '\n\n',
    );
  }

  query(query: string) {
    fs.promises.appendFile(
      this.file,
      query.replace(/\"public\"./g, '').replace(/\"/g, '') + '\n',
    );
  }

  error(query: any) {
    const error = query?.response?.error;
    if (error ?? query) console.log(error ?? query);
    fs.promises.appendFile(this.file, error ?? JSON.stringify(query) + '\n');
  }
}
