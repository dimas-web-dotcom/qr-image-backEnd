import inquirer from 'inquirer';
import qr from 'qr-image';
import fs, { appendFile, writeFile } from 'fs';


inquirer
  .prompt([
    {"message": "Masukan URL yang akan anda jadikan QR-IMAGE.",
     "name": "url"
    }
  ])
  .then((answers) => {
    const URL = answers.url;
    const qrImage = qr.image(URL);
    qrImage.pipe(fs.createWriteStream('qrImage.png'));

    writeFile('message.txt', URL, (err) => {
        if(err) throw err;
        console.log('Data berhasil disimpan!');
    });
  })
  .catch((error) => {
    if (error.isTtyError) {
      // Prompt couldn't be rendered in the current environment
    } else {
      // Something else went wrong
    }
  });


