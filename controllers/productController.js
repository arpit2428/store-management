const Product = require('../models/Product');

// POST /products - Add new product
const addProduct = async (req, res, next) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
};

// GET /products - Get all products
const getAllProducts = async (req, res, next) => {
  try {
    const products = await Product.find();
    res.status(200).json({ success: true, count: products.length, data: products });
  } catch (err) {
    next(err);
  }
};

// GET /products/:id - Get product by ID
const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
    res.status(200).json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
};

// PUT /products/:id - Update product
const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
    res.status(200).json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
};

// DELETE /products/:id - Delete product
const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
    res.status(200).json({ success: true, message: 'Product deleted successfully' });
  } catch (err) {
    next(err);
  }
};

// GET /products/search?name=xyz - Search by name
const searchByName = async (req, res, next) => {
  try {
    const { name } = req.query;
    const products = await Product.find({
      productName: { $regex: name, $options: 'i' }
    });
    res.status(200).json({ success: true, count: products.length, data: products });
  } catch (err) {
    next(err);
  }
};

// GET /products/category?cat=xyz - Filter by category
const filterByCategory = async (req, res, next) => {
  try {
    const { cat } = req.query;
    const products = await Product.find({ category: cat });
    res.status(200).json({ success: true, count: products.length, data: products });
  } catch (err) {
    next(err);
  }
};

module.exports = { addProduct, getAllProducts, getProductById, updateProduct, deleteProduct, searchByName, filterByCategory };