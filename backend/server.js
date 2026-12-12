

// this is called middle ware and app.get in this get is http method
// res and req are http parameter for request and response cycle
import express from 'express';

const app =  express();

app.get('/' , (req , res) => {

    res.send("Hello World");
    

});

app.listen(3000);
console.log('Keep cooking Pops');


