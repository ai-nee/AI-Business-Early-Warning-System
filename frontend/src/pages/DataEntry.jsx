import React, { useState, useContext } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { AuthContext } from '../context/AuthContext';
import { LogOut, DollarSign, TrendingDown, PackagePlus, CheckCircle } from 'lucide-react';

const DataEntry = () => {
  const { user, logout } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('sales');
  
  // Form states
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [itemName, setItemName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [threshold, setThreshold] = useState('');
  
  const [totalCustomers, setTotalCustomers] = useState('');
  const [returningCustomers, setReturningCustomers] = useState('');
  
  const [status, setStatus] = useState({ type: '', message: '' });

  const showSuccess = (msg) => {
    setStatus({ type: 'success', message: msg });
    setTimeout(() => setStatus({ type: '', message: '' }), 3000);
  };

  const showError = (msg) => {
    setStatus({ type: 'error', message: msg });
    setTimeout(() => setStatus({ type: '', message: '' }), 3000);
  };

  const handleSaleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/data/sales', { amount });
      setAmount('');
      showSuccess('Sale recorded successfully!');
    } catch (err) {
      showError('Failed to record sale.');
    }
  };

  const handleExpenseSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/data/expenses', { amount, category });
      setAmount('');
      setCategory('');
      showSuccess('Expense recorded successfully!');
    } catch (err) {
      showError('Failed to record expense.');
    }
  };

  const handleInventorySubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/data/inventory', { itemName, quantity, threshold });
      setItemName('');
      setQuantity('');
      setThreshold('');
      showSuccess('Inventory item added successfully!');
    } catch (err) {
      showError('Failed to add inventory item.');
    }
  };

  const handleCustomerSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/data/customers', { totalCustomers, returningCustomers });
      setTotalCustomers('');
      setReturningCustomers('');
      showSuccess('Customer metrics recorded successfully!');
    } catch (err) {
      showError('Failed to record customer metrics.');
    }
  };

  return (
    <div className="container" style={{ marginTop: '2rem' }}>
      <header style={{ marginBottom: '3rem' }}>
        <div>
          <h1 className="heading-primary">Data Hub</h1>
          <p className="text-muted" style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Welcome back, {user?.name || user?.email}</p>
          <p style={{ color: 'var(--accent-primary)', opacity: 0.8 }}>
            <strong>Why enter data here?</strong> The AI Expert System needs fresh data to calculate your Health Score accurately. Try to update your metrics weekly!
          </p>
        </div>
      </header>

      {status.message && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            padding: '1rem', 
            borderRadius: '12px', 
            marginBottom: '2rem',
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.5rem',
            backgroundColor: status.type === 'success' ? 'rgba(31, 193, 107, 0.1)' : 'rgba(226, 76, 76, 0.1)',
            color: status.type === 'success' ? 'var(--accent-success)' : 'var(--accent-danger)'
          }}
        >
          <CheckCircle size={18} />
          {status.message}
        </motion.div>
      )}

      <div className="glass-card">
        <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', marginBottom: '2rem' }}>
          <button 
            onClick={() => setActiveTab('sales')}
            style={{ 
              background: 'none', border: 'none', color: activeTab === 'sales' ? 'var(--accent-primary)' : 'var(--text-muted)', 
              fontWeight: '600', fontSize: '1.1rem', cursor: 'pointer', padding: '0.5rem 1rem',
              borderBottom: activeTab === 'sales' ? '2px solid var(--accent-primary)' : '2px solid transparent'
            }}>
            Sales
          </button>
          <button 
            onClick={() => setActiveTab('expenses')}
            style={{ 
              background: 'none', border: 'none', color: activeTab === 'expenses' ? 'var(--accent-primary)' : 'var(--text-muted)', 
              fontWeight: '600', fontSize: '1.1rem', cursor: 'pointer', padding: '0.5rem 1rem',
              borderBottom: activeTab === 'expenses' ? '2px solid var(--accent-primary)' : '2px solid transparent'
            }}>
            Expenses
          </button>
          <button 
            onClick={() => setActiveTab('inventory')}
            style={{ 
              background: 'none', border: 'none', color: activeTab === 'inventory' ? 'var(--accent-primary)' : 'var(--text-muted)', 
              fontWeight: '600', fontSize: '1.1rem', cursor: 'pointer', padding: '0.5rem 1rem',
              borderBottom: activeTab === 'inventory' ? '2px solid var(--accent-primary)' : '2px solid transparent'
            }}>
            Inventory
          </button>
          <button 
            onClick={() => setActiveTab('customers')}
            style={{ 
              background: 'none', border: 'none', color: activeTab === 'customers' ? 'var(--accent-primary)' : 'var(--text-muted)', 
              fontWeight: '600', fontSize: '1.1rem', cursor: 'pointer', padding: '0.5rem 1rem',
              borderBottom: activeTab === 'customers' ? '2px solid var(--accent-primary)' : '2px solid transparent'
            }}>
            Customers
          </button>
        </div>

        {activeTab === 'sales' && (
          <motion.form initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} onSubmit={handleSaleSubmit}>
            <p className="text-muted" style={{ marginBottom: '1.5rem', fontSize: '0.95rem' }}>
              <strong>Tip:</strong> Recording regular sales helps the AI detect growth or decline trends before they become critical.
            </p>
            <div style={{ marginBottom: '1.5rem' }}>
              <label>Sale Amount ($)</label>
              <div style={{ position: 'relative' }}>
                <DollarSign size={18} color="var(--text-muted)" style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', left: '1rem' }} />
                <input type="number" step="0.01" placeholder="e.g. 1500.00" value={amount} onChange={(e) => setAmount(e.target.value)} required style={{ paddingLeft: '3rem' }} />
              </div>
            </div>
            <button type="submit" className="btn-primary">Record Sale</button>
          </motion.form>
        )}

        {activeTab === 'expenses' && (
          <motion.form initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} onSubmit={handleExpenseSubmit}>
            <p className="text-muted" style={{ marginBottom: '1.5rem', fontSize: '0.95rem' }}>
              <strong>Tip:</strong> The AI compares expenses against sales to calculate your profit margin and warn you if costs are rising too fast.
            </p>
            <div style={{ marginBottom: '1rem' }}>
              <label>Expense Amount ($)</label>
              <div style={{ position: 'relative' }}>
                <TrendingDown size={18} color="var(--text-muted)" style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', left: '1rem' }} />
                <input type="number" step="0.01" placeholder="e.g. 300.00" value={amount} onChange={(e) => setAmount(e.target.value)} required style={{ paddingLeft: '3rem' }} />
              </div>
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <label>Category</label>
              <input type="text" placeholder="e.g. Rent, Utilities, Software" value={category} onChange={(e) => setCategory(e.target.value)} required />
            </div>
            <button type="submit" className="btn-primary">Record Expense</button>
          </motion.form>
        )}

        {activeTab === 'inventory' && (
          <motion.form initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} onSubmit={handleInventorySubmit}>
            <p className="text-muted" style={{ marginBottom: '1.5rem', fontSize: '0.95rem' }}>
              <strong>Tip:</strong> Tell us what items you have and set a 'Warning Threshold'. The AI will alert you when stock gets critically low.
            </p>
            <div style={{ marginBottom: '1rem' }}>
              <label>Item Name</label>
              <div style={{ position: 'relative' }}>
                <PackagePlus size={18} color="var(--text-muted)" style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', left: '1rem' }} />
                <input type="text" placeholder="e.g. Premium Widget" value={itemName} onChange={(e) => setItemName(e.target.value)} required style={{ paddingLeft: '3rem' }} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <div style={{ flex: 1, marginBottom: '1.5rem' }}>
                <label>Current Quantity</label>
                <input type="number" placeholder="e.g. 50" value={quantity} onChange={(e) => setQuantity(e.target.value)} required />
              </div>
              <div style={{ flex: 1, marginBottom: '1.5rem' }}>
                <label>Warning Threshold</label>
                <input type="number" placeholder="e.g. 10" value={threshold} onChange={(e) => setThreshold(e.target.value)} required />
              </div>
            </div>
            <button type="submit" className="btn-primary">Add Inventory</button>
          </motion.form>
        )}

        {activeTab === 'customers' && (
          <motion.form initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} onSubmit={handleCustomerSubmit}>
            <p className="text-muted" style={{ marginBottom: '1.5rem', fontSize: '0.95rem' }}>
              <strong>Tip:</strong> Knowing your 'Retention Rate' helps the AI warn you about a "Leaky Bucket" (losing loyal customers despite high sales).
            </p>
            <div style={{ marginBottom: '1rem' }}>
              <label>Total Customers (This week/month)</label>
              <input type="number" placeholder="e.g. 100" value={totalCustomers} onChange={(e) => setTotalCustomers(e.target.value)} required />
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <label>How many of those were Returning Customers?</label>
              <input type="number" placeholder="e.g. 20" value={returningCustomers} onChange={(e) => setReturningCustomers(e.target.value)} required />
            </div>
            <button type="submit" className="btn-primary">Record Customer Metrics</button>
          </motion.form>
        )}
      </div>
    </div>
  );
};

export default DataEntry;
