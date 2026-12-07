let express = require('express');
let router = express.Router();
let mongoose = require('mongoose');

// connect my router with my model
let Activity = require('../models/activity');

// Authentication middleware
function requireAuth(req, res, next) {
    if (!req.isAuthenticated()) {
        req.flash('error', 'Please login or register to perform this action.');
        return res.redirect('/login');
    }
    next();
}

/* Read Operation */
router.get('/', async(req, res, next) => {
    try {
        const Activitylist = await Activity.find();
        res.render('Activities/list', {
            title: 'Activities',
            Activitylist: Activitylist
        });
    }
    catch(err) {
        console.log(err);
        res.render('Activities/list', {
            title: 'Activities',
            Activitylist: [],
            error: 'Error on Server'
        });
    }
});

/* Create Operation */

/* GET - Display Add Activity Page */
router.get('/add', requireAuth, function(req, res, next) {
    res.render('Activities/add', {
        title: 'Add Activity'
    });
});

/* POST - Process Add Activity */
router.post('/add', requireAuth, async(req, res, next) => {
    try {
        await Activity.create({
            name: req.body.name,
            course: req.body.course,
            dueDate: req.body.dueDate,
            comment: req.body.comment,
            status: req.body.status || 'Pending'
        });
        res.redirect('/activities');
    }
    catch(err) {
        console.log(err);
        res.redirect('/activities');
    }
});

/* Update Operation */

/* GET - Display Edit Page */
router.get('/edit/:id', requireAuth, async(req, res, next) => {
    try {
        const activity = await Activity.findById(req.params.id);
        res.render('Activities/edit', {
            title: 'Edit Activity',
            activity: activity
        });
    }
    catch(err) {
        console.log(err);
        res.redirect('/activities');
    }
});

/* POST - Process Edit */
router.post('/edit/:id', requireAuth, async(req, res, next) => {
    try {
        await Activity.findByIdAndUpdate(req.params.id, {
            name: req.body.name,
            course: req.body.course,
            dueDate: req.body.dueDate,
            comment: req.body.comment,
            status: req.body.status
        });
        res.redirect('/activities');
    }
    catch(err) {
        console.log(err);
        res.redirect('/activities');
    }
});

/* POST - Mark as Completed */
router.post('/complete/:id', requireAuth, async(req, res, next) => {
    try {
        await Activity.findByIdAndUpdate(req.params.id, {
            status: 'Completed'
        });
        res.redirect('/activities');
    }
    catch(err) {
        console.log(err);
        res.redirect('/activities');
    }
});

/* Delete Operation */

/* POST - Delete Activity */
router.post('/delete/:id', requireAuth, async(req, res, next) => {
    try {
        await Activity.findByIdAndDelete(req.params.id);
        res.redirect('/activities');
    }
    catch(err) {
        console.log(err);
        res.redirect('/activities');
    }
});

module.exports = router;