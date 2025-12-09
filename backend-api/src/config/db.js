const mysql = require('mysql2');


const pool = mysql.createPool({
  host: "127.0.0.1",
  user: "root",
  password: "ZahraÉbh",
  database: "api-product",
  port: 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// tester la connexion
pool.getConnection((err, connection) => {
  if (err) {
    console.error('Erreur de connexion à MySQL:', err.message);
  } else {
    console.log('Connecté à la base de données !');
    connection.release();
  }
});
module.exports = pool;

