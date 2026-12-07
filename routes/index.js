let express = require('express');
let router = express.Router();

let passport = require('passport');

let userModel = require('../models/user');
let User = userModel.User;

/* GET home page. */
router.get('/', function(req, res, next) {
    res.render('index', {
        title: 'Student Activity Tracker',
        displayName: req.user ? req.user.displayName : ''
    });
});

/* GET home page. */
router.get('/home', function(req, res, next) {
    res.render('index', {
        title: 'Student Activity Tracker',
        displayName: req.user ? req.user.displayName : ''
    });
});

/* GET login page */
router.get('/login', function(req, res, next) {
    res.render('Authen/login', {
        title: 'Login',
        message: req.flash('loginMessage'),
        displayName: req.user ? req.user.displayName : ''
    });
});

/* POST login page */
router.post('/login', passport.authenticate('local', {
    successRedirect: '/activities',
    failureRedirect: '/login',
    failureFlash: true
}));

/* GET login page */
router.get('/login', function(req, res, next) {
    res.render('Authen/login', {
        title: 'Login',
        message: req.flash('error'),
        displayName: req.user ? req.user.displayName : ''
    });
});

/* POST login page */
router.post('/login', passport.authenticate('local', {
    successRedirect: '/activities',
    failureRedirect: '/login',
    failureFlash: true
}));

/* GET register page */
router.get('/register', function(req, res, next) {
    res.render('Authen/register', {
        title: 'Register',
        message: req.flash('registerMessage'),
        displayName: req.user ? req.user.displayName : ''
    });
});

/* POST register page */
router.post('/register', async function(req, res, next) {
    try {
        let newUser = new User({
            username: req.body.username,
            email: req.body.email,
            displayName: req.body.displayName
        });

        await User.register(newUser, req.body.password);

        res.redirect('/login');
    }
    catch (err) {
        req.flash('registerMessage', err.message);
        res.redirect('/register');
    }
});

/* GET logout */
router.get('/logout', function(req, res, next) {
    req.logout(function(err) {
        if (err) {
            return next(err);
        }

        res.redirect('/login');
    });
});


module.exports = router;
