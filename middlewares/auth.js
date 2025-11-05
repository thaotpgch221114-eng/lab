
const checkLoginSession = (req, res, next) => {
  if (req.session && req.session.username) {
    
    next(); 
  } else {
   
    res.redirect('/auth/login'); 
  }
};

module.exports = checkLoginSession;