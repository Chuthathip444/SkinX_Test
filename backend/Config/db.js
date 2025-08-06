const mysql = require("mysql");

const db = mysql.createConnection({
    host: "localhost",   
    user: "root",
    password: "",
    database: "skinx"
})


module.exports = db;