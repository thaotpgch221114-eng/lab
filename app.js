var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var mongoose = require('mongoose');
// 1. Import package
var cors = require('cors');

var app = express(); // <-- Lần 1 (Giữ lại)

// 2. Kích hoạt CORS cho tất cả các request
app.use(cors());

var session = require('express-session');

var mongoURI = "mongodb+srv://thao2004:1442004thao@cw.wz4rwp3.mongodb.net/web?retryWrites=true&w=majority";
mongoose.connect(mongoURI)
  .then(() => console.log('✅ Đã kết nối thành công với MongoDB!'))
  .catch(err => console.error('❌ Lỗi kết nối MongoDB:', err.message));

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var categoryRouter = require('./routes/category');
var productRouter = require('./routes/product');
var authRouter = require('./routes/auth'); 

// var app = express(); // <-- Lần 2 (Đã bị xóa)

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'hbs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use(session({
  secret: 'practice_makes_perfect', 
  saveUninitialized: false,
  cookie: { maxAge: 24 * 60 * 60 * 1000 }
}));

app.use((req, res, next) => {
  res.locals.username = req.session.username; 
  next();
});

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/category', categoryRouter);
app.use('/product', productRouter);
app.use('/auth', authRouter); 


app.use(function(req, res, next) {
  next(createError(404));
});

app.use(function(err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;