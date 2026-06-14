const express = require('express');
const { PrismaClient } = require('@prisma/client');
const authenticateToken = require('../middleware/auth');
const { generateAssessment } = require('../engine/expertSystem');

const router = express.Router();
const prisma = new PrismaClient();

router.use(authenticateToken);

// Trigger a new assessment
router.get('/', async (req, res) => {
  try {
    // 1. Run the expert system
    const payload = await generateAssessment(req.user.userId);
    
    // 2. Save it to the database
    const assessment = await prisma.riskAssessment.create({
      data: payload
    });

    // 3. Fetch historical assessments for the trend chart
    const history = await prisma.riskAssessment.findMany({
      where: { userId: req.user.userId },
      orderBy: { createdAt: 'asc' },
      take: 10 // Get the last 10 assessments
    });

    res.json({ current: assessment, history });
  } catch (error) {
    console.error('Error generating assessment:', error);
    res.status(500).json({ error: 'Failed to generate health assessment' });
  }
});

module.exports = router;
