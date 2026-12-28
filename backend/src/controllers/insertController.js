

import insertmodel from '../models/insertmodels.js';

const NewData = async (req, res) => {

   console.log("1 hi");
    const { product_name, price , discription  } = req.body; 
       
     if( !product_name || !price || !discription ){
     

        return res.status(400).json({error: 'Filling Product name ,  price   and discription must be  important!'});
     }


    try {

        const Data = await insertmodel.AddDataInDB();

        res.status(200).json(Data);
    }

    catch (err) {

        res.status(500).json({error: err.message});
    }
   
};


export default  NewData ;