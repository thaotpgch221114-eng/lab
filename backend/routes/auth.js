
const express = require('express');
const router = express.Router();
const UserModel = require('../models/UserModel');
const bcrypt = require('bcryptjs'); 
const salt = 8; 


router.get('/register', (req, res) => {
  res.render('auth/register'); 
});

router.post('/register', async (req, res) => {
  try {
    const userRegistration = req.body;
    const hashPassword = bcrypt.hashSync(userRegistration.password, salt); 
    
    const user = {
      username: userRegistration.username,
      password: hashPassword 
    };
    
    await UserModel.create(user); 
    res.redirect('/auth/login'); 
  } catch (err) {
    res.send(err); 
  }
}); 


router.get('/login', (req, res) => {
  res.render('auth/login');
});

router.post('/login', async (req, res) => {
  try {
    const userLogin = req.body;
    const user = await UserModel.findOne({ username: userLogin.username }); 
    
    if (user) {
      const hash = bcrypt.compareSync(userLogin.password, user.password); 
      
      if (hash) {
        req.session.username = user.username; 
        res.redirect('/'); 
      } else {
        
        res.redirect('/auth/login'); 
      }
    } else {
  
      res.redirect('/auth/login'); 
    }
  } catch (err) {
    res.send(err); 
  }
});

router.get('/logout', (req, res) => {
  req.session.destroy(); 
  res.redirect('/auth/login'); 
}); 

module.exports = router;
