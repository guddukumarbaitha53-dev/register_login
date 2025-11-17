const { error } = require('console');
const mysql=require('mysql2');
const db=mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database:"company"
});
db.connect((error)=>{
    if(error){
        console.log("database is connection failed",+error);
    }
    else{
        console.log("database is connect successfully");
    }
});
module.exports=db;
