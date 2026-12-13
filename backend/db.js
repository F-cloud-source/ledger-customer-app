

// making new pool connection for Post Sql Database
// Using pool connection to Import all Database Credenials Safely Without Expose password or leak on GITHUB
const { Pool } = require('pg');

// dotenv library is used for env file access
require('dotenv').config();

const pool = new Pool({
    user: process.env.DB_USER,
    password: procress.env.DB_PASSWORD,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
});

// Use module.export = { query ....}  for rewrite SQL in other part of BACKEND file not need to add Database credenials all time Manual

module.exports = {
    
    query: (text , params) => pool.query(text, params)
};










