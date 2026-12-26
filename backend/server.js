

// this is called middle ware and app.get in this get is http method
// res and req are http parameter for request and response cycle

import express from 'express';
import { query }  from './db.js';
const app =  express();

import 'dotenv/config';

// Creating api end point to Add new data for products in database

app.post('/bought_item' , (req , res) => {

    const { product_name, price , discription} = req.body;
       
     if(!product_name || !price || !discription){
  


        
        return res.status(400).json({error: 'Filling Product name and price and Discription is important!'});
     }


     try {

        const query = 'INSERT INTO bought_item (product_name, price , discription) VALUES ($1 , $2) RETURNING *';
// Response in 210  and
        res.status(210).json(results.rows[0]);
     }
     
     catch(err){

       console.error('Database Error:' , err);

       res.status(500).json({error: 'Fails to insert Data for products try again please'});
     }
});



app.listen(5000);
console.log('Server is running at port{5000}');


