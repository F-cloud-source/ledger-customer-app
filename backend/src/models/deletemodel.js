
import { query} from '../config/db.js';

const DeleteData = async (product_name) => {


  

    const sql  = 'DELETE FROM bought_item WHERE product_name = $1 RETURNING *;'
     const values = [ product_name ];

     const result = await query(sql, values);


     return result.rows[0];

}

export default DeleteData;