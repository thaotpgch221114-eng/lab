const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');

const Product = require('../models/ProductModel');
const Category = require('../models/categoryModel');

// --- (Phần Multer (upload ảnh) của bạn giữ nguyên) ---
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'public/images');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage: storage });

// ==========================================================
// ⭐ CÁC ROUTE API DÀNH CHO VUE.JS (LAB 4) ⭐
// ==========================================================

// GET /product/api
// Trả về JSON cho Vue.js
router.get('/api', async (req, res) => {
  try {
    const products = await Product.find({}).populate('category');
    // Quan trọng: Dùng res.json() để gửi dữ liệu JSON
    res.json(products); 
  } catch (err) {
    res.status(500).json({ message: 'Error fetching products', error: err.message });
  }
});

// DELETE /product/api/delete/:id
// Xử lý yêu cầu xóa từ Vue.js (dùng method DELETE)
router.delete('/api/delete/:id', async (req, res) => {
  try {
    const id = req.params.id;
    await Product.findByIdAndDelete(id);
    // Quan trọng: Trả về JSON xác nhận
    res.json({ message: 'Product deleted successfully' }); 
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete product', error: err.message });
  }
});


// ==========================================================
// CÁC ROUTE WEB DÀNH CHO HANDLEBARS (LAB CŨ)
// (Toàn bộ code cũ của bạn nằm ở dưới đây, giữ nguyên)
// ==========================================================

router.get('/', async (req, res) => {
  try {
    const products = await Product.find({}).populate('category');
    res.render('product/index', { productList: products });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching products', error: err.message });
  }
});

router.get('/add', async (req, res) => {
  try {
    const categoryList = await Category.find({});
    res.render('product/add', { categoryList: categoryList });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching categories', error: err.message });
  }
});

router.post('/add', upload.single('imageUrl'), async (req, res) => {
  try {
    const productData = req.body;
    if (req.file) {
      productData.imageUrl = '/images/' + req.file.filename;
    }
    await Product.create(productData);
    res.redirect('/product');
  } catch (err) {
    res.status(400).json({ message: 'Failed to create product', error: err.message });
  }
});

router.get('/delete/:id', async (req, res) => {
  try {
    const id = req.params.id;
    await Product.findByIdAndDelete(id);
    res.redirect('/product');
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete product', error: err.message });
  }
});

router.get('/edit/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const product = await Product.findById(id).lean();
    const categories = await Category.find({}).lean();
    const categoryList = categories.map(cat => {
      return {
        ...cat,
        isSelected: cat._id.toString() === product.category.toString()
      };
    });
    res.render('product/edit', {
      product: product,
      categoryList: categoryList
    });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching product for edit', error: err.message });
  }
});

router.post('/edit/:id', upload.single('imageUrl'), async (req, res) => {
  try {
    const id = req.params.id;
    const data = req.body;
    if (req.file) {
      data.imageUrl = '/images/' + req.file.filename;
    }
    await Product.findByIdAndUpdate(id, data);
    res.redirect('/product');
  } catch (err) {
    res.status(400).json({ message: 'Failed to update product', error: err.message });
  }
});

router.post('/search', async (req, res) => {
  try {
    const keyword = req.body.keyword;
    const productList = await Product.find({ name: new RegExp(keyword, 'i') }).populate('category');
    res.render('product/index', { productList: productList });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

router.get('/sort/asc', async (req, res) => {
  try {
    const productList = await Product.find().sort({ name: 1 }).populate('category');
    res.render('product/index', { productList: productList });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

router.get('/sort/desc', async (req, res) => {
  try {
    const productList = await Product.find().sort({ name: -1 }).populate('category');
    res.render('product/index', { productList: productList });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

module.exports = router;