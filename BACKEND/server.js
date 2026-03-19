const express = require('express');
const app = express();

app.get("/", (req, res) => {
    res.send('Hello, World! this is my first node js server');
})

app.get("/about", (req, res) => {
    res.send('This is the about page.');
})

app.get("/contact", (req, res) => {
    res.send('This is the contact page.');
})

app.listen(4000, () => {
    console.log('Server is started....');
})