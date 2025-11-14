// db.js
import mysql from "mysql2";

const connection = mysql.createConnection({
    host: "127.0.0.1",
    user: "root",
    password: "",
    database: "escuela",
    port: 3307 // <- puerto corregido
});

connection.connect((err) => {
    if (err) {
        console.error("Error al conectar:", err);
    } else {
        console.log("Conexión exitosa a MySQL en 127.0.0.1:3307");
    }
});

export default connection;
