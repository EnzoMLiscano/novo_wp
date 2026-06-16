import mysql from "mysql2"

export const bd = mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"12345",
    database:"wedding_pass",
    port:"3306"
});

bd.connect((err) => {
    if(err){
        console.log("conexão não estabelecida!!!");
    } else {
        console.log("conexão estabelecida");
    }
});