import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    const studentId = localStorage.getItem('studentId');
    const isAdmin = studentId === 'admin';

    const handleLogout = () => {
        localStorage.clear();
        window.location.href = '/'; // Full refresh on logout
    };

    return (
        <nav style={{ background: '#1a1a1a', color: '#fff', padding: '15px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ margin: 0, color: '#00d4ff' }}>{isAdmin ? 'ADMIN PANEL' : 'CAMPUS BITES'}</h2>
            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                {isAdmin ? (
                    <Link to="/admin" style={{ color: '#fff', textDecoration: 'none' }}>Dashboard</Link>
                ) : (
                    <>
                        <Link to="/menu" style={{ color: '#fff', textDecoration: 'none' }}>Menu</Link>
                        <Link to="/my-orders" style={{ color: '#fff', textDecoration: 'none' }}>My Orders</Link>
                    </>
                )}
                <span style={{ color: '#888', fontSize: '12px' }}>ID: {studentId}</span>
                <button onClick={handleLogout} style={{ background: '#ff4d4d', color: 'white', border: 'none', padding: '8px 12px', borderRadius: '4px', cursor: 'pointer' }}>Logout</button>
            </div>
        </nav>
    );
};

export default Navbar;