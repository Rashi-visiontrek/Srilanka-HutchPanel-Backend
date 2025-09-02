const { createPool } = require("mysql2");
require("dotenv").config({ path: "../.env" });


const pool = createPool({
  port: process.env.DB_PORT,
  user: process.env.MYSQL_USER,
  host: process.env.DB_HOST,
  password: process.env.DB_PASS,
  database: process.env.MYSQL_DB,
  connectionLimit: 10,
});

const poolToonflix = createPool({
  port: process.env.DB_PORT_TOONFLIX,
  user: process.env.MYSQL_USER_TOONFLIX,
  host: process.env.DB_HOST_TOONFLIX,
  password: process.env.DB_PASS_TOONFLIX,
  database: process.env.MYSQL_DB_TOONFLIX,
  connectionLimit: 10,
});

const pool_bmd = createPool({
  port: process.env.DB_PORT,
  user: process.env.DB_USER_BMD,
  host: process.env.DB_HOST,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME_BMD,
  connectionLimit: 10,
});

const pool_animax = createPool({
  port: process.env.DB_PORT,
  user: process.env.DB_USER_ANIMAX,
  host: process.env.DB_HOST,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME_ANIMAX,
  connectionLimit: 10,  
});

const pool_Digitize = createPool({
  port: process.env.DB_PORT,
  user: process.env.DB_USER_DIGITIZE,
  host: process.env.DB_HOST_DIGITIZE,
  password: process.env.DB_PASS_DIGITIZE,
  database: process.env.DB_NAME_DIGITIZE,
  connectionLimit: 10,
});

module.exports = { pool,poolToonflix,pool_bmd,pool_animax,pool_Digitize};
