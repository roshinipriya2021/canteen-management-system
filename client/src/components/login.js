import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [userId, setUserId] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        const cleanId = userId.trim().toLowerCase();
        
        if (!cleanId) return alert("Please enter an ID");

        localStorage.setItem('studentId', cleanId);

        // We use window.location.href to FORCE a full refresh. 
        // This solves the "Student not working" issue instantly.
        if (cleanId === 'admin') {
            window.location.href = '/admin';
        } else {
            window.location.href = '/menu';
        }
    };

    return (
        <div style={{ height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', background: '#f4f4f4' }}>
            <form onSubmit={handleLogin} style={{ background: 'white', padding: '40px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
                <h2 style={{ textAlign: 'center' }}>Campus Bites</h2>
                <input 
                    type="text" 
                    placeholder="Enter ID (or 'admin')" 
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                    style={{ width: '100%', padding: '12px', marginBottom: '15px', borderRadius: '6px', border: '1px solid #ddd', boxSizing: 'border-box' }}
                />
                <button type="submit" style={{ width: '100%', padding: '12px', background: '#00d4ff', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
                    Login
                </button>
            </form>
        </div>
    );
};

export default Login;