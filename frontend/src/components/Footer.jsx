import React from 'react';
import { Activity, Mail, Phone, Globe } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{
      backgroundColor: 'var(--bg-card)',
      borderTop: '1px solid var(--border-color)',
      padding: '4rem 2rem 2rem 2rem',
      marginTop: 'auto'
    }}>
      <div className="container" style={{ padding: 0, display: 'flex', flexDirection: 'column', gap: '3rem' }}>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
          
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <Activity color="var(--accent-primary)" size={24} />
              <span style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'white' }}>Business Early warning System</span>
            </div>
            <p className="text-muted" style={{ lineHeight: '1.6', fontSize: '0.95rem' }}>
              The AI-Powered Business Failure Early Warning System. We analyze your sales, expenses, and inventory to predict trends and save your business from decline.
            </p>
          </div>

          <div>
            <h4 style={{ color: 'white', marginBottom: '1.2rem' }}>Product</h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <li><a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.95rem' }}>Features</a></li>
              <li><a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.95rem' }}>Pricing</a></li>
              <li><a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.95rem' }}>AI Expert Engine</a></li>
            </ul>
          </div>

          <div>
            <h4 style={{ color: 'white', marginBottom: '1.2rem' }}>Company</h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <li><a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.95rem' }}>About Us</a></li>
              <li><a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.95rem' }}>Contact</a></li>
              <li><a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.95rem' }}>Advertise</a></li>
            </ul>
          </div>

        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-color)', paddingTop: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
          <p className="text-muted" style={{ fontSize: '0.9rem' }}>
            &copy; {new Date().getFullYear()} VitalSign AI. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <Mail size={20} color="var(--text-muted)" style={{ cursor: 'pointer' }} />
            <Phone size={20} color="var(--text-muted)" style={{ cursor: 'pointer' }} />
            <Globe size={20} color="var(--text-muted)" style={{ cursor: 'pointer' }} />
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
