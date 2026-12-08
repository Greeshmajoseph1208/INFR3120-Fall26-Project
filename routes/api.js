let express = require('express');
let router = express.Router();
let mongoose = require('mongoose');
let jwt = require('jsonwebtoken');

let Activity = require('../models/activity');
let User = require('../models/user').User;

// Token check: used on routes that need a logged-in user
function requireToken(req, res, next) {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;

    if (!token) {
        return res.status(401).json({ success: false, message: 'Login required' });
    }

    try {
        req.user = jwt.verify(token, process.env.JWT_SECRET);
        next();
    } catch (err) {
        return res.status(401).json({ success: false, message: 'Invalid or expired token' });
    }
}

/* ---------- AUTH ---------- */

router.post('/auth/register', async (req, res) => {
    try {
        const { username, email, displayName, password } = req.body;

        if (!username || !email || !displayName || !password) {
            return res.status(400).json({ success: false, message: 'All fields are required' });
        }

        await User.register(new User({ username, email, displayName }), password);

        res.status(201).json({ success: true, message: 'Registered successfully' });

    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
});

router.post('/auth/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        const { user, error } = await User.authenticate()(username, password);

        if (!user || error) {
            return res.status(401).json({ success: false, message: 'Invalid username or password' });
        }

        const token = jwt.sign(
            { id: user._id, username: user.username, displayName: user.displayName },
            process.env.JWT_SECRET,
            { expiresIn: '2h' }
        );

        res.json({ success: true, token, displayName: user.displayName });

    } catch (err) {
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

/* ---------- ACTIVITIES ---------- */

// Read all activities
router.get('/activities', async (req, res) => {
    try {
        const activities = await Activity.find();

        res.json({ success: true, data: activities });

    } catch (err) {
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// Read one activity
router.get('/activities/:id', async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ success: false, message: 'Invalid activity id' });
        }

        const activity = await Activity.findById(req.params.id);

        if (!activity) {
            return res.status(404).json({ success: false, message: 'Activity not found' });
        }

        res.json({ success: true, data: activity });

    } catch (err) {
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// Create activity - login required
router.post('/activities', requireToken, async (req, res) => {
    try {
        const { name, course, dueDate, comment, status } = req.body;

        if (!name || !course || !dueDate) {
            return res.status(400).json({ success: false, message: 'Name, course, and due date are required' });
        }

        const activity = await Activity.create({
            name, course, dueDate, comment, status: status || 'Pending'
        });

        res.status(201).json({ success: true, data: activity });

    } catch (err) {
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// Update activity - login required
router.put('/activities/:id', requireToken, async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ success: false, message: 'Invalid activity id' });
        }

        const { name, course, dueDate, comment, status } = req.body;

        const activity = await Activity.findByIdAndUpdate(
            req.params.id,
            { name, course, dueDate, comment, status },
            { new: true }
        );

        if (!activity) {
            return res.status(404).json({ success: false, message: 'Activity not found' });
        }

        res.json({ success: true, data: activity });

    } catch (err) {
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// Mark activity as completed - login required
router.patch('/activities/:id/complete', requireToken, async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ success: false, message: 'Invalid activity id' });
        }

        const activity = await Activity.findByIdAndUpdate(
            req.params.id,
            { status: 'Completed' },
            { new: true }
        );

        if (!activity) {
            return res.status(404).json({ success: false, message: 'Activity not found' });
        }

        res.json({ success: true, data: activity });

    } catch (err) {
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// Delete activity - login required
router.delete('/activities/:id', requireToken, async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ success: false, message: 'Invalid activity id' });
        }

        const activity = await Activity.findByIdAndDelete(req.params.id);

        if (!activity) {
            return res.status(404).json({ success: false, message: 'Activity not found' });
        }

        res.json({ success: true, message: 'Activity deleted' });

    } catch (err) {
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// Any other /api path
router.use((req, res) => {
    res.status(404).json({ success: false, message: 'API route not found' });
});

module.exports = router;