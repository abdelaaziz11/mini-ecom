const Product = require("../models/products.model");

exports.getProducts = (req, res) => {
  Product.getAllProducts((err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

exports.getProduct = (req, res) => {
  Product.getProductById(req.params.id, (err, results) => {
    if (err) return res.status(404).json(err);
    res.json(results[0]);
  });
};

exports.createProduct = (req, res) => {
  Product.createProduct(req.body, (err, result) => {
    if (err) return res.status(400).json(err);
    if (req.body.name = "") return res.status(400).json({ message: "name is required" });
    if (req.body.price <= 0) return res.status(400).json( { message: "pice must be more that 0" });
    if (req.body.stock <= 0) return res.status(400).json( { message: "stock must be more that 0" });

    res.status(201).json({ message: "Product added!" });
  });
};

exports.updateProduct = (req, res) => {
  Product.updateProduct(req.params.id, req.body, (err) => {
    if (err) return res.status(404).json(err);
    res.status(200).json({ message: "Product updated!" });
  });
};

exports.deleteProduct = (req, res) => {
  Product.deleteProduct(req.params.id, (err) => {
    if (err) return res.status(404).json(err);
    res.status(204).json({ message: "Product deleted!" });
  });
};
