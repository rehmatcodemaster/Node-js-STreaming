const express = require('express');
const fs = require('fs');
const status = require('express-status-monitor'); 

const app = express();
const port = 3000;

app.use(status());

app.get('/', (req, res) => {
   const stream = fs.createReadStream('./sample.txt', 'utf-8' );
   stream.on('data', (chunk) => {
      res.write(chunk);
      stream.on('end', () => {
         res.end();
      });
   });

  })


app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
