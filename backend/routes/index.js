var express = require('express');
var router = express.Router();
const checkLoginSession = require('../middlewares/auth'); 

router.get('/', checkLoginSession, function(req, res, next) {
  res.render('index', { title: 'Express' });
});

module.exports = router;