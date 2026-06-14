import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShieldAlert, TrendingUp, BellRing, ArrowRight } from 'lucide-react';

const Landing = () => {
  return (
    <div style={{ flex: 1 }}>
      {/* HERO SECTION */}
      <section className="container" style={{ display: 'flex', alignItems: 'center', minHeight: '80vh', gap: '4rem', flexWrap: 'wrap-reverse' }}>
        <motion.div 
          style={{ flex: 1, minWidth: '300px' }}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div style={{ 
            display: 'inline-block', 
            padding: '0.4rem 1rem', 
            background: 'rgba(138, 99, 247, 0.1)', 
            color: 'var(--accent-primary)',
            borderRadius: '20px',
            fontSize: '0.9rem',
            fontWeight: '600',
            marginBottom: '1.5rem'
          }}>
            AI-POWERED PREDICTION
          </div>
          <h1 style={{ fontSize: '3.5rem', lineHeight: '1.1', marginBottom: '1.5rem' }}>
            Save Your Business <br/>
            <span style={{ color: 'var(--text-muted)' }}>Before It Declines.</span>
          </h1>
          <p className="text-muted" style={{ fontSize: '1.2rem', lineHeight: '1.6', marginBottom: '2.5rem', maxWidth: '500px' }}>
            This project acts as an early warning system for your business. We analyze your sales, expenses, and inventory to detect hidden risks and prevent failure.
          </p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <Link to="/data-hub" style={{ textDecoration: 'none' }}>
              <button className="btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
                Get Started <ArrowRight size={20} />
              </button>
            </Link>
          </div>
        </motion.div>

        <motion.div 
          style={{ flex: 1, minWidth: '300px', display: 'flex', justifyContent: 'center' }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div style={{ position: 'relative' }}>
            {/* Glowing background blob behind image */}
            <div style={{ 
              position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
              width: '80%', height: '80%', background: 'var(--accent-primary)', filter: 'blur(100px)', opacity: 0.3, zIndex: -1 
            }}></div>
            <img 
              src="/hero-image.png" 
              alt="Business Growth and Security" 
              style={{ width: '100%', maxWidth: '500px', borderRadius: '24px', border: '1px solid var(--border-color)', boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }}
            />
          </div>
        </motion.div>
      </section>

      {/* FEATURES SECTION */}
      <section style={{ backgroundColor: 'var(--bg-card)', padding: '6rem 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 className="heading-primary" style={{ fontSize: '2.5rem' }}>How Business Early Warning System Works</h2>
            <p className="text-muted">Three simple steps to secure your business's future.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <motion.div className="glass-card" whileHover={{ y: -10 }} transition={{ duration: 0.3 }}>
              <div style={{ background: 'rgba(138, 99, 247, 0.1)', width: '60px', height: '60px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                <TrendingUp size={28} color="var(--accent-primary)" />
              </div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '1rem' }}>1. Connect Data</h3>
              <p className="text-muted" style={{ lineHeight: '1.6' }}>Log your daily or weekly sales, expenses, and inventory levels into our secure, intuitive dashboard.</p>
            </motion.div>

            <motion.div className="glass-card" whileHover={{ y: -10 }} transition={{ duration: 0.3 }}>
              <div style={{ background: 'rgba(245, 166, 35, 0.1)', width: '60px', height: '60px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                <ShieldAlert size={28} color="var(--accent-warning)" />
              </div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '1rem' }}>2. AI Analysis</h3>
              <p className="text-muted" style={{ lineHeight: '1.6' }}>Our expert rule-based engine instantly analyzes your cash flow and stock ratios to calculate your Health Score.</p>
            </motion.div>

            <motion.div className="glass-card" whileHover={{ y: -10 }} transition={{ duration: 0.3 }}>
              <div style={{ background: 'rgba(31, 193, 107, 0.1)', width: '60px', height: '60px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                <BellRing size={28} color="var(--accent-success)" />
              </div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '1rem' }}>3. Early Warnings</h3>
              <p className="text-muted" style={{ lineHeight: '1.6' }}>If your score drops to 'Warning' or 'Critical', you receive immediate, actionable recommendations to fix it.</p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
