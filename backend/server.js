

// this is called middle ware and app.get in this get is http method
// res and req are http parameter for request and response cycle

import express from 'express';


import 'dotenv/config';

const app =  express();

import NewData from './src/routes/insertRoutes.js';
app.use(express.json());

app.use('./bougt_item' , NewData);

app.use((req,res , next) => {

    console.log('Postman Hit:', req.method , req.originalUrl);
    next();
})

app.listen(3000);
console.log('Server is running at port');


