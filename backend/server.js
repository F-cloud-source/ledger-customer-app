

// this is called middle ware and app.get in this get is http method
// res and req are http parameter for request and response cycle

import express from 'express';


import 'dotenv/config';

const app =  express();

import insertRoutes from './src/routes/insertRoutes.js';

import DeleteRoutes from './src/routes/deleteRoute.js';

app.use(express.json());

app.use('/bought_item/save' , insertRoutes);
app.use('/bought_item/delete' , DeleteRoutes);

app.listen(3000);
console.log('Server is running at port');



