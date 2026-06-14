const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function generateAssessment(userId) {
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  // 1. Fetch Data
  const sales = await prisma.sale.findMany({
    where: { userId, date: { gte: thirtyDaysAgo } }
  });
  
  const expenses = await prisma.expense.findMany({
    where: { userId, date: { gte: thirtyDaysAgo } }
  });

  const inventory = await prisma.inventory.findMany({
    where: { userId }
  });

  const customerMetrics = await prisma.customerMetric.findMany({
    where: { userId, createdAt: { gte: thirtyDaysAgo } },
    orderBy: { createdAt: 'desc' },
    take: 1
  });

  // 2. Initialize Assessment
  let score = 100;
  let recommendations = [];
  let alerts = [];

  // 3. Rule 1: Cash Flow (Sales vs Expenses)
  const totalSales = sales.reduce((sum, sale) => sum + sale.amount, 0);
  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  if (totalSales === 0 && totalExpenses > 0) {
    score -= 40;
    alerts.push("CRITICAL: You have expenses but zero sales in the last 30 days.");
    recommendations.push("Immediate action required: Halt non-essential expenses and focus 100% on revenue generation.");
  } else if (totalExpenses > totalSales) {
    const deficitRatio = totalExpenses / totalSales;
    if (deficitRatio > 1.5) {
      score -= 30;
      alerts.push(`SEVERE: Expenses are ${((deficitRatio - 1) * 100).toFixed(0)}% higher than sales.`);
      recommendations.push("Your burn rate is extremely high. Cut software subscriptions, renegotiate rent, or reduce inventory orders immediately.");
    } else {
      score -= 15;
      alerts.push("WARNING: You are operating at a loss. Expenses exceed sales.");
      recommendations.push("Review your expense categories to find quick areas to cut back this week.");
    }
  } else if (totalSales > 0 && totalExpenses > 0) {
    const margin = (totalSales - totalExpenses) / totalSales;
    if (margin < 0.1) {
      score -= 10;
      alerts.push("WARNING: Profit margin is critically thin (under 10%).");
      recommendations.push("You are profitable, but barely. Consider raising prices slightly or auditing your cost of goods sold.");
    } else {
      recommendations.push("Cash flow is positive and margins look healthy. Keep up the good work!");
    }
  }

  // 4. Rule 2: Inventory Thresholds
  let lowStockItems = 0;
  for (const item of inventory) {
    if (item.quantity <= item.threshold) {
      lowStockItems++;
      alerts.push(`INVENTORY: ${item.itemName} is low (Current: ${item.quantity}, Threshold: ${item.threshold}).`);
    }
  }
  
  if (lowStockItems > 0) {
    score -= (5 * lowStockItems); // Deduct 5 points per low stock item
    recommendations.push(`You have ${lowStockItems} item(s) running out of stock. Reorder soon to avoid losing sales.`);
  }

  // 5. Rule 3: Customer Retention (Leaky Bucket)
  if (customerMetrics.length > 0) {
    const latestMetric = customerMetrics[0];
    if (latestMetric.totalCustomers > 0) {
      const retentionRate = latestMetric.returningCustomers / latestMetric.totalCustomers;
      
      if (retentionRate < 0.15) {
        score -= 20;
        alerts.push(`RETENTION: Severe "Leaky Bucket" detected. Retention rate is only ${(retentionRate * 100).toFixed(0)}%.`);
        recommendations.push("Stop spending on acquiring new customers. Focus on figuring out why existing customers are not returning.");
      } else if (retentionRate > 0.40) {
        // Bonus points for great retention, cap at 100
        score += 10;
        recommendations.push(`Excellent customer loyalty (${(retentionRate * 100).toFixed(0)}% retention). Consider launching a referral program.`);
      }
    }
  } else {
    recommendations.push("Enter Customer Metrics in the Data Hub to unlock retention analysis.");
  }

  // Ensure score stays within 0-100 bounds
  score = Math.max(0, Math.min(100, score));

  // Determine Status
  let status = 'Healthy';
  if (score < 50) status = 'Critical';
  else if (score < 80) status = 'At Risk';

  // Format recommendations as a JSON string so it fits in the single String column
  const payload = {
    score,
    status,
    recommendations: JSON.stringify({ alerts, recommendations }),
    userId
  };

  return payload;
}

module.exports = { generateAssessment };
