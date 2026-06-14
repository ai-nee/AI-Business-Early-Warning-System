import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Activity, LogIn, UserPlus } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1.5rem 2rem',
      backgroundColor: 'rgba(24, 27, 33, 0.8)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid var(--border-color)',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }} onClick={() => navigate('/')}>
        <Activity color="var(--accent-primary)" size={28} />
        <span style={{ fontSize: '1.4rem', fontWeight: 'bold', letterSpacing: '-0.02em', color: 'white' }}>
          Business Early<span style={{ color: 'var(--accent-primary)' }}> Warning system</span>
        </span>
      </div>

      <div style={{ display: 'flex', gap: '1rem' }}>
        {user ? (
          <>
            <Link to="/" style={{ textDecoration: 'none' }}>
              <button className="nav-btn">Home</button>
            </Link>
            <Link to="/data-hub" style={{ textDecoration: 'none' }}>
              <button className="nav-btn">Data Hub</button>
            </Link>
            <Link to="/dashboard" style={{ textDecoration: 'none' }}>
              <button className="nav-btn">Dashboard</button>
            </Link>
            <button className="nav-btn-danger" onClick={logout}>
              Sign Out
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ textDecoration: 'none' }}>
              <button className="nav-btn">Sign In</button>
            </Link>
            <Link to="/register" style={{ textDecoration: 'none' }}>
              <button className="nav-btn">Start Free</button>
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
