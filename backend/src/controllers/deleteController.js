

import DeleteData from '../models/deletemodel.js';


const CuttingData = async (req, res) => {


    const {product_name } = req.body;


    try {

    
         const dataDelete = await  DeleteData(product_name);

         res.status(200).json(dataDelete);

    }

    catch(error){

     console.log(error, "Error Happened");
      
     res.status(400).json({error: error.message})
    }
}



export default CuttingData;
