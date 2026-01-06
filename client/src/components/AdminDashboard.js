import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_URL } from '../url'; // Ensure you created url.js in client/src

const AdminDashboard = () => {
    // State for Menu Management
    const [menuItems, setMenuItems] = useState([]);
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [category, setCategory] = useState('Snacks');
    const [isSpecial, setIsSpecial] = useState(false);

    // State for Orders
    const [orders, setOrders] = useState([]);

    // Categories List (Match these with Student Menu)
    const categories = ['Veg', 'Non-Veg', 'Drinks', 'Snacks'];

    const fetchData = async () => {
        try {
            // Using dynamic API_URL
            const menuRes = await axios.get(`${API_URL}/menu/all`);
            const orderRes = await axios.get(`${API_URL}/orders/all`);
            
            // Sort menu items by category for the Admin to see them grouped
            const sortedMenu = menuRes.data.sort((a, b) => a.category.localeCompare(b.category));
            
            setMenuItems(sortedMenu);
            setOrders(orderRes.data);
        } catch (err) {
            console.error("Error fetching data:", err);
        }
    };

    useEffect(() => {
        fetchData();
        const interval = setInterval(fetchData, 5000); // Poll for new orders every 5s
        return () => clearInterval(interval);
    }, []);

    // --- MENU ACTIONS ---

    const handleAddItem = async (e) => {
        e.preventDefault();
        if (!name || !price) return alert("Please fill Name and Price");
        
        try {
            // Using dynamic API_URL
            await axios.post(`${API_URL}/menu/add`, { 
                name, 
                price, 
                category, 
                isSpecial 
            });
            setName(''); setPrice(''); setIsSpecial(false);
            fetchData();
            alert("Item Added successfully!");
        } catch (err) {
            alert("Error adding item");
        }
    };

    const toggleStock = async (id, currentStatus) => {
        // Using dynamic API_URL
        await axios.patch(`${API_URL}/menu/update/${id}`, { 
            isAvailable: !currentStatus 
        });
        fetchData();
    };

    const deleteItem = async (id) => {
        if (window.confirm("Are you sure you want to PERMANENTLY delete this item?")) {
            // Using dynamic API_URL
            await axios.delete(`${API_URL}/menu/delete/${id}`);
            fetchData();
        }
    };

    // --- ORDER ACTIONS ---

    const updateOrderStatus = async (orderId, newStatus) => {
        // Using dynamic API_URL
        await axios.patch(`${API_URL}/orders/update/${orderId}`, { status: newStatus });
        fetchData();
    };

    return (
        <div style={{ padding: '30px', background: '#121212', minHeight: '100vh', color: '#fff', fontFamily: 'sans-serif' }}>
            <h1 style={{ color: '#00d4ff', borderBottom: '2px solid #333', paddingBottom: '10px' }}>Kitchen Control Center</h1>

            <div style={{ display: 'flex', gap: '30px', marginTop: '20px', flexWrap: 'wrap' }}>
                
                {/* LEFT: ADD NEW ITEM FORM */}
                <div style={{ flex: 1, minWidth: '300px', background: '#1e1e1e', padding: '20px', borderRadius: '12px', height: 'fit-content' }}>
                    <h3>Add New Food Item</h3>
                    <form onSubmit={handleAddItem} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        <input 
                            type="text" placeholder="Item Name" value={name} 
                            onChange={(e) => setName(e.target.value)}
                            style={inputStyle}
                        />
                        <input 
                            type="number" placeholder="Price (₹)" value={price} 
                            onChange={(e) => setPrice(e.target.value)}
                            style={inputStyle}
                        />
                        <select 
                            value={category} 
                            onChange={(e) => setCategory(e.target.value)} 
                            style={inputStyle}
                        >
                            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                        </select>
                        
                        <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                            <input 
                                type="checkbox" checked={isSpecial} 
                                onChange={(e) => setIsSpecial(e.target.checked)} 
                            />
                            Mark as Today's Special ⭐
                        </label>

                        <button type="submit" style={buttonStyle}>Add to Menu</button>
                    </form>
                </div>

                {/* RIGHT: LIVE ORDER QUEUE */}
                <div style={{ flex: 2, minWidth: '350px', background: '#1e1e1e', padding: '20px', borderRadius: '12px' }}>
                    <h3>Live Orders 🔔</h3>
                    <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                        {orders.filter(o => o.status !== 'Delivered').map(order => (
                            <div key={order._id} style={orderCardStyle}>
                                <div>
                                    <strong>ID: {order.studentId}</strong>
                                    <p style={{ margin: '5px 0', fontSize: '14px' }}>
                                        {order.items.map(i => `${i.name} x${i.quantity}`).join(', ')}
                                    </p>
                                    <small style={{ color: '#00d4ff' }}>Total: ₹{order.totalAmount}</small>
                                </div>
                                <div style={{ display: 'flex', gap: '10px' }}>
                                    <button onClick={() => updateOrderStatus(order._id, 'Ready')} style={{ background: '#ffcc00', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>Ready</button>
                                    <button onClick={() => updateOrderStatus(order._id, 'Delivered')} style={{ background: '#28a745', color: '#fff', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>Delivered</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* BOTTOM: MENU MANAGEMENT TABLE */}
            <div style={{ marginTop: '40px', background: '#1e1e1e', padding: '20px', borderRadius: '12px', overflowX: 'auto' }}>
                <h3>Manage Menu Items</h3>
                <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
                    <thead>
                        <tr style={{ background: '#333', textAlign: 'left' }}>
                            <th style={tdStyle}>Name</th>
                            <th style={tdStyle}>Category</th>
                            <th style={tdStyle}>Price</th>
                            <th style={tdStyle}>Status</th>
                            <th style={tdStyle}>Special</th>
                            <th style={tdStyle}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {menuItems.map(item => (
                            <tr key={item._id} style={{ borderBottom: '1px solid #333' }}>
                                <td style={tdStyle}>{item.name}</td>
                                <td style={tdStyle}><span style={{ fontSize: '12px', background: '#444', padding: '2px 8px', borderRadius: '10px' }}>{item.category}</span></td>
                                <td style={tdStyle}>₹{item.price}</td>
                                <td style={tdStyle}>
                                    <button 
                                        onClick={() => toggleStock(item._id, item.isAvailable)}
                                        style={{ background: item.isAvailable ? '#28a745' : '#ff4d4d', color: '#fff', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }}
                                    >
                                        {item.isAvailable ? 'In Stock' : 'Out of Stock'}
                                    </button>
                                </td>
                                <td style={tdStyle}>{item.isSpecial ? '⭐ Yes' : 'No'}</td>
                                <td style={tdStyle}>
                                    <button onClick={() => deleteItem(item._id)} style={{ background: 'none', border: 'none', color: '#ff4d4d', cursor: 'pointer', fontSize: '18px' }}>🗑️</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

// Styles
const inputStyle = { padding: '10px', borderRadius: '6px', border: '1px solid #444', background: '#2a2a2a', color: '#fff' };
const buttonStyle = { padding: '12px', background: '#00d4ff', color: '#000', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' };
const tdStyle = { padding: '12px' };
const orderCardStyle = { 
    background: '#2a2a2a', padding: '15px', borderRadius: '8px', marginBottom: '10px', 
    display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderLeft: '4px solid #00d4ff' 
};

export default AdminDashboard;