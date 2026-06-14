const express = require('express');
const { PrismaClient } = require('@prisma/client');
const authenticateToken = require('../middleware/auth');

const router = express.Router();
const prisma = new PrismaClient();

// Apply the authentication middleware to all routes in this file
router.use(authenticateToken);

// === SALES ROUTES ===
router.post('/sales', async (req, res) => {
  try {
    const { amount, date } = req.body;
    const sale = await prisma.sale.create({
      data: {
        amount: parseFloat(amount),
        date: date ? new Date(date) : new Date(),
        userId: req.user.userId
      }
    });
    res.status(201).json(sale);
  } catch (error) {
    console.error('Error adding sale:', error);
    res.status(500).json({ error: 'Failed to add sale' });
  }
});

router.get('/sales', async (req, res) => {
  try {
    const sales = await prisma.sale.findMany({
      where: { userId: req.user.userId },
      orderBy: { date: 'desc' }
    });
    res.json(sales);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch sales' });
  }
});

// === EXPENSE ROUTES ===
router.post('/expenses', async (req, res) => {
  try {
    const { amount, category, date } = req.body;
    const expense = await prisma.expense.create({
      data: {
        amount: parseFloat(amount),
        category,
        date: date ? new Date(date) : new Date(),
        userId: req.user.userId
      }
    });
    res.status(201).json(expense);
  } catch (error) {
    console.error('Error adding expense:', error);
    res.status(500).json({ error: 'Failed to add expense' });
  }
});

router.get('/expenses', async (req, res) => {
  try {
    const expenses = await prisma.expense.findMany({
      where: { userId: req.user.userId },
      orderBy: { date: 'desc' }
    });
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch expenses' });
  }
});

// === INVENTORY ROUTES ===
router.post('/inventory', async (req, res) => {
  try {
    const { itemName, quantity, threshold } = req.body;
    const item = await prisma.inventory.create({
      data: {
        itemName,
        quantity: parseInt(quantity),
        threshold: parseInt(threshold),
        userId: req.user.userId
      }
    });
    res.status(201).json(item);
  } catch (error) {
    console.error('Error adding inventory item:', error);
    res.status(500).json({ error: 'Failed to add inventory item' });
  }
});

router.get('/inventory', async (req, res) => {
  try {
    const inventory = await prisma.inventory.findMany({
      where: { userId: req.user.userId },
      orderBy: { createdAt: 'desc' }
    });
    res.json(inventory);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch inventory' });
  }
});

// === CUSTOMER ROUTES ===
router.post('/customers', async (req, res) => {
  try {
    const { totalCustomers, returningCustomers } = req.body;
    const metric = await prisma.customerMetric.create({
      data: {
        totalCustomers: parseInt(totalCustomers),
        returningCustomers: parseInt(returningCustomers),
        userId: req.user.userId
      }
    });
    res.status(201).json(metric);
  } catch (error) {
    console.error('Error adding customer metrics:', error);
    res.status(500).json({ error: 'Failed to add customer metrics' });
  }
});

module.exports = router;
