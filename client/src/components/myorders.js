import React, { useState, useEffect } from 'react';
import axios from 'axios';

const MyOrders = () => {
    const [myOrders, setMyOrders] = useState([]);
    const studentId = localStorage.getItem('studentId');

    const fetchMyOrders = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/orders/all');
            const filtered = res.data.filter(order => order.studentId === studentId);
            setMyOrders(filtered);
        } catch (err) { console.error(err); }
    };

    useEffect(() => {
        fetchMyOrders();
        const interval = setInterval(fetchMyOrders, 5000);
        return () => clearInterval(interval);
    }, [studentId]);

    return (
        <div style={{ padding: '20px' }}>
            <h3>📦 My Order Status</h3>
            {myOrders.map(order => (
                <div key={order._id} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '8px', marginBottom: '10px', display: 'flex', justifyContent: 'space-between' }}>
                    <div><strong>{order.items.map(i => i.name).join(", ")}</strong><br/><small>Token: {order._id.slice(-5).toUpperCase()}</small></div>
                    <div style={{ color: order.status === 'Delivered' ? 'green' : 'orange', fontWeight: 'bold' }}>{order.status}</div>
                </div>
            ))}
        </div>
    );
};

export default MyOrders;