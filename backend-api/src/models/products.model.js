const db = require("../config/db");

// Create table if not exists
const createTableQuery = `
CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  stock INT NOT NULL,
  category VARCHAR(100) NOT NULL,
  description TEXT,
  imageUrl VARCHAR(255)
)
`;

db.query(createTableQuery, (err) => {
  if (err) throw err;
  console.log("Products table ready!");
});

// MODEL FUNCTIONS

exports.getAllProducts = callback => {
  db.query("SELECT * FROM products", callback);
};

exports.getProductById = (id, callback) => {
  db.query("SELECT * FROM products WHERE id = ?", [id], callback);
};

exports.createProduct = (product, callback) => {
  db.query("INSERT INTO products SET ?", product, callback);
};

exports.updateProduct = (id, product, callback) => {
  db.query("UPDATE products SET ? WHERE id = ?", [product, id], callback);
};

exports.deleteProduct = (id, callback) => {
  db.query("DELETE FROM products WHERE id = ?", [id], callback);
};