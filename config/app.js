require('dotenv').config();

let createError = require('http-errors');
let express = require('express');
let path = require('path');
let cookieParser = require('cookie-parser');
let logger = require('morgan');

// Authentication 
let session = require('express-session');
let passport = require('passport');
let passportLocal = require('passport-local');
let localStrategy = passportLocal.Strategy;
let flash = require('connect-flash');

let indexRouter = require('../routes/index');
let activityRouter = require('../routes/activity');
const { title } = require('process');

let app = express();
app.locals.displayName = '';

// MongoDB 
const mongoose = require('mongoose');
let DB = require('./db');
mongoose.connect(DB.URI);

let mongoDB = mongoose.connection;
mongoDB.on('error', console.error.bind(console, 'Connection Error'));
mongoDB.once('open', () => {
    console.log('Connected to your MongoDB')
});

// Session
app.use(session({
    secret: process.env.SESSION_SECRET,
    saveUninitialized: false,
    resave: false
}));


let userModel = require('../models/user');
let User = userModel.User;

app.use(flash());

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());
passport.use(User.createStrategy());

app.use(passport.initialize());
app.use(passport.session());


//displayName availablity in all EJS views
app.use(function(req, res, next) {
    res.locals.displayName = req.user ? req.user.displayName : '';
    next();
});

// View engine setup
app.set('views', path.join(__dirname, '../views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, '../public')));
app.use(express.static(path.join(__dirname, '../node_modules')));

app.use('/', indexRouter);
let cors = require('cors');
let apiRouter = require('../routes/api');
app.use('/api', cors({
    origin: [process.env.FRONTEND_URL, 'http://localhost:4200'],
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use('/api', apiRouter);
app.use('/activities', activityRouter);

// Catch 404 and forward to error handler
app.use(function(req, res, next) {
    next(createError(404));
});

// Error handler
app.use(function(err, req, res, next) {
    // Set locals, only providing error in development
    res.locals.message = err.message;
    res.locals.error = req.app.get('env') === 'development' ? err : {};

    // Render error page
    res.status(err.status || 500);
    res.render('error', { title: 'Error' });
});

module.exports = app;