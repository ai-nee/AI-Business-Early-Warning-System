import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Activity, AlertTriangle, Lightbulb, TrendingUp } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAssessment = async () => {
      try {
        const response = await axios.get('/assessment');
        setData(response.data);
      } catch (err) {
        console.error('Failed to load assessment', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAssessment();
  }, []);

  if (loading) return <div className="container" style={{ marginTop: '4rem', textAlign: 'center' }}>Loading AI Assessment...</div>;

  if (!data || !data.current) {
    return (
      <div className="container" style={{ marginTop: '2rem' }}>
        <h1 className="heading-primary">AI Health Dashboard</h1>
        <div className="glass-card" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
          <h2>No Data Found</h2>
          <p className="text-muted" style={{ marginBottom: '2rem' }}>Please enter Sales, Expenses, and Inventory data in the Data Hub first so the AI can analyze your business.</p>
          <Link to="/data-hub"><button className="btn-primary">Go to Data Hub</button></Link>
        </div>
      </div>
    );
  }

  const { current, history } = data;
  let parsedRecs = { alerts: [], recommendations: [] };
  try {
    parsedRecs = JSON.parse(current.recommendations);
  } catch (e) {}

  const scoreColor = current.score >= 80 ? 'var(--accent-success)' : current.score >= 50 ? 'var(--accent-warning)' : 'var(--accent-danger)';

  const chartData = history.map(h => ({
    date: new Date(h.createdAt).toLocaleDateString(),
    score: h.score
  }));

  return (
    <div className="container" style={{ marginTop: '2rem', flex: 1, paddingBottom: '4rem' }}>
      <header style={{ marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="heading-primary">AI Health Dashboard</h1>
          <p className="text-muted">Analysis of your last 30 days of business data.</p>
        </div>
        <div style={{ textAlign: 'right', background: 'var(--bg-card)', padding: '1.5rem', borderRadius: '16px', border: '1px solid var(--border-color)', minWidth: '200px' }}>
          <div style={{ fontSize: '3.5rem', fontWeight: 'bold', color: scoreColor, lineHeight: '1' }}>{current.score}</div>
          <div style={{ fontSize: '1.2rem', color: scoreColor, fontWeight: '600', textTransform: 'uppercase', marginTop: '0.5rem' }}>{current.status}</div>
        </div>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
        
        {/* Alerts Panel */}
        <div className="glass-card">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', color: 'var(--accent-danger)' }}>
            <AlertTriangle size={24} /> Critical Alerts
          </h3>
          {parsedRecs.alerts.length === 0 ? (
            <p className="text-muted">No critical alerts at this time. Great job!</p>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {parsedRecs.alerts.map((alert, i) => (
                <motion.li 
                  key={i} 
                  initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                  style={{ background: 'rgba(226, 76, 76, 0.1)', padding: '1.2rem', borderRadius: '12px', marginBottom: '1rem', borderLeft: '4px solid var(--accent-danger)', lineHeight: '1.5' }}
                >
                  {alert}
                </motion.li>
              ))}
            </ul>
          )}
        </div>

        {/* Recommendations Panel */}
        <div className="glass-card">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', color: 'var(--accent-primary)' }}>
            <Lightbulb size={24} /> AI Recommendations
          </h3>
          {parsedRecs.recommendations.length === 0 ? (
            <p className="text-muted">No recommendations at this time.</p>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {parsedRecs.recommendations.map((rec, i) => (
                <motion.li 
                  key={i} 
                  initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                  style={{ background: 'rgba(138, 99, 247, 0.1)', padding: '1.2rem', borderRadius: '12px', marginBottom: '1rem', borderLeft: '4px solid var(--accent-primary)', lineHeight: '1.5' }}
                >
                  {rec}
                </motion.li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Trend Chart */}
      {history.length > 0 && (
        <div className="glass-card" style={{ padding: '2rem' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
            <TrendingUp size={24} /> Health Score Trend
          </h3>
          <div style={{ height: '300px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                <XAxis dataKey="date" stroke="var(--text-muted)" />
                <YAxis stroke="var(--text-muted)" domain={[0, 100]} />
                <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', borderRadius: '8px', color: 'white' }} />
                <Line type="monotone" dataKey="score" stroke="var(--accent-primary)" strokeWidth={4} dot={{ r: 6, fill: 'var(--bg-card)', strokeWidth: 2 }} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
