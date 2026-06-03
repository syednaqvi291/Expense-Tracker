const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Transaction = require('../models/Transaction');
const User = require('../models/User');

const JWT_SECRET = "my_super_secret_key_123";

// 🔐 Middleware: Token Verify karne ke liye
const authenticate = (req, res, next) => {
    const token = req.header('Authorization');
    if (!token) return res.status(401).json({ error: 'No token, authorization denied' });
    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded.user;
        next();
    } catch (err) {
        res.status(401).json({ error: 'Token is not valid' });
    }
};

// 📑 1. USER SIGNUP ROUTE
router.post('/signup', async (req, res) => {
    const { name, email, password } = req.body;
    try {
        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ error: 'User already exists' });

        user = new User({ name, email, password });
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);
        await user.save();

        const payload = { user: { id: user.id } };
        jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' }, (err, token) => {
            if (err) throw err;
            res.json({ token });
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 🔑 2. USER LOGIN ROUTE
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        let user = await User.findOne({ email });
        if (!user) return res.status(400).json({ error: 'Invalid Credentials' });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ error: 'Invalid Credentials' });

        const payload = { user: { id: user.id } };
        jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' }, (err, token) => {
            if (err) throw err;
            res.json({ token });
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 💰 3. ADD TRANSACTION (Linked to User)
router.post('/', authenticate, async (req, res) => {
    try {
        const newTx = new Transaction({
            ...req.body,
            userId: req.user.id // Assigning to logged in user
        });
        await newTx.save();
        res.status(201).json(newTx);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 📊 4. GET ALL TRANSACTIONS (Specific to User)
router.get('/', authenticate, async (req, res) => {
    try {
        const txs = await Transaction.find({ userId: req.user.id }).sort({ date: -1 });
        res.json(txs);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ❌ 5. DELETE TRANSACTION
router.delete('/:id', authenticate, async (req, res) => {
    try {
        await Transaction.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
        res.json({ message: 'Transaction deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 🧠 6. SMART INSIGHTS API (Aggregated by specific User ID)
router.get('/insights', authenticate, async (req, res) => {
    const mongoose = require('mongoose');
    try {
        const userObjId = new mongoose.Types.ObjectId(req.user.id);

        const categoryData = await Transaction.aggregate([
            { $match: { userId: userObjId, type: 'expense' } },
            { $group: { _id: '$category', total: { $sum: '$amount' } } }
        ]);

        const totals = await Transaction.aggregate([
            { $match: { userId: userObjId } },
            { $group: { _id: '$type', total: { $sum: '$amount' } } }
        ]);

        let totalIncome = 0;
        let totalExpense = 0;

        totals.forEach(t => {
            if (t._id === 'income') totalIncome = t.total;
            if (t._id === 'expense') totalExpense = t.total;
        });

        const insights = [];
        if (totalExpense > totalIncome && totalIncome > 0) {
            insights.push("⚠️ Budget Alert: Your total monthly expenses have exceeded your total income! Consider cutting down.");
        }

        categoryData.forEach(cat => {
            if (cat._id === 'Food' && cat.total > 5000) {
                insights.push("🍔 Smart Tip: You have spent over ₹5,000 on Food this month. Home-cooked meals could save money.");
            }
    });

        if (insights.length === 0) {
            insights.push("✅ Looking Good! Your budget and spending patterns are completely under control.");
        }

        res.json({ categoryData, totalIncome, totalExpense, balance: totalIncome - totalExpense, insights });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;