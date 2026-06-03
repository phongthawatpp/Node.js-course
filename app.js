const express = require('express');
const chalk = require('chalk');
const debug = require('debug')('app');
const morgan = require('morgan');
const path = require('path');
const products = require('./data/product.json');
const productRouter = express.Router();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(morgan('combined'));
app.use(express.static(path.join(__dirname, "/public/")));

app.set("views", path.join(__dirname, "src", "views"));
app.set("view engine", "ejs");

app.get('/products', (req, res) => {
    res.render('products', {
        products: products.products
    });
});

app.use("/products", productRouter);

app.get('/', (req, res) => {
    res.render('index', {
        title: 'My App',
        username: 'Diamondlnw007',
        customers: ['Alice', 'Bob', 'Charlie']
    });
});

app.listen(PORT, () => {
    console.log(`Example app listening on port ${PORT}`);
    //console.log("Example app listening on port") +chalk.green(":" + port)); ไม่รู้ทำไมใช้ไม่ได้
})