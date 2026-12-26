

// making new pool connection for Post Sql Database
// Using pool connection to Import all Database Credenials Safely Without Expose password or leak on GITHUB

import 'dotenv/config';
import pg from 'pg';
const { Pool } = pg;

// dotenv library is used for env file access

const pool = new Pool({
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
});

// Use module.export = { query ....}  for rewrite SQL in other part of BACKEND file not need to add Database credenials all time Manual

    
  export const query =  (text , params) => pool.query(text, params);

pool.query('SELECT NOW()' , (err , res) => {

     if (err)(

        console.error("Database connection passed")
     )

     else{

        console.log("Database is failed")
     }
});










