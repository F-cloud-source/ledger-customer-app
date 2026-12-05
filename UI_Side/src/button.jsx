

// Send Request for Saving Data in Datbase jsut saving Data 
// Css Module for Data Saving Feature

import styles from './button.module.css'


function AddData(){
   

    function PrintName(){

    }


    function DeleteData(){

       console.log("Delete Data is Working Smooth Bro");
       
       console.log("It is Working Well");
    }
     return(
      <div>

    <button className={styles.Btn_1} onClick={PrintName}>Add Data</button>
    <button className={styles.Btn_2}  onClick={DeleteData}>Delete Data</button>
    <input placeholder= "Insert User Input" ></input>
   </div>

     )
   



}


export default AddData;