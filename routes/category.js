const express = require('express');
const router = express.Router();
const Category = require('../models/categoryModel');
const Product = require('../models/ProductModel');

router.get('/', async (req, res) => {
  try {
    const categoryList = await Category.find({});
    res.render('category/index', { categoryList: categoryList });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching categories', error: err.message });
  }
});

router.get('/add', (req, res) => {
  res.render('category/add');
});

router.post('/add', async (req, res) => {
  try {
    const category = req.body;
    await Category.create(category);
    res.redirect('/category');
  } catch (err) {
    res.status(400).json({ message: 'Failed to create category', error: err.message });
  }
});


router.get('/edit/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const category = await Category.findById(id);
    res.render('category/edit', { category: category });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching category', error: err.message });
  }
});

router.post('/edit/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const data = req.body;
    await Category.findByIdAndUpdate(id, data);
    res.redirect('/category');
  } catch (err) {
    res.status(400).json({ message: 'Failed to update category', error: err.message });
  }
});

router.get('/delete/:id', async (req, res) => {
  try {
    const id = req.params.id; 
    await Category.findByIdAndDelete(id);
    res.redirect('/category'); 
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete category', error: err.message });
  }
// Filter: Lấy sản phẩm theo category ID
router.get('/detail/:id', async (req, res) => {
  try {
    const id = req.params.id;
    // Tìm TẤT CẢ sản phẩm có trường 'category' khớp với 'id'
    const productList = await Product.find({ category: id }).populate('category');

    // Render trang 'product/index' (trang danh sách sản phẩm)
    // nhưng chỉ với các sản phẩm đã lọc
    res.render('product/index', { productList: productList });
  } catch (err) {
    res.status(500).send(err.message);
  }
});
});



module.exports = router;