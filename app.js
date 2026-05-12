const express = require('express');
//const chalk = require('chalk'); ไม่รู้ทำไมใช้ไม่ได้
const debug = require('debug')('app');
const morgan = require('morgan');
const path = require('path');

const app = express();
const port = 3000;

app.use(morgan('combined'));
app.use(express.static(path.join(__dirname, '/public/')));

app.get('/', (req, res) => {
    res.send('Hello Diamondlnw007');
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
    //console.log("Example app listening on port") +chalk.green(":" + port)); ไม่รู้ทำไมใช้ไม่ได้
})