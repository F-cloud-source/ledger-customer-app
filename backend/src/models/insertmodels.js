

import {query}   from '../config/db.js';


const AddDataInDB = async (product_name , price, discription) => {

     const AddData = 'INSERT INTO bought_item (product_name, price , discription) VALUES ($1 , $2 , $3) RETURNING *';
      
     const values = [product_name , price , discription];
    
     const result = await query(AddData, values);

     return result.rows[0];
}


export default  AddDataInDB ;