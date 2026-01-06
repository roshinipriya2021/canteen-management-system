import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_URL } from '../url'; // Ensure you created url.js in client/src

const MenuList = () => {
    const [items, setItems] = useState([]);
    const [filteredItems, setFilteredItems] = useState([]);
    const [cart, setCart] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const studentId = localStorage.getItem('studentId');

    const categories = ['All', 'Veg', 'Non-Veg', 'Drinks', 'Snacks'];

    // 1. Fetch Menu Items using API_URL
    useEffect(() => {
        axios.get(`${API_URL}/menu/all`)
            .then(res => {
                // Sort: Specials first
                const sorted = res.data.sort((a, b) => b.isSpecial - a.isSpecial);
                setItems(sorted);
                setFilteredItems(sorted);
            })
            .catch(err => console.error("Error fetching menu:", err));
    }, []);

    // 2. Combined Search & Category Filter Logic
    useEffect(() => {
        let result = items;

        if (selectedCategory !== 'All') {
            result = result.filter(item => item.category === selectedCategory);
        }

        if (searchTerm) {
            result = result.filter(item => 
                item.name.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        setFilteredItems(result);
    }, [searchTerm, selectedCategory, items]);

    // 3. Add / Increase Quantity
    const addToCart = (item) => {
        if (!item.isAvailable) return;
        const exist = cart.find(x => x._id === item._id);
        if (exist) {
            setCart(cart.map(x => x._id === item._id ? { ...exist, quantity: exist.quantity + 1 } : x));
        } else {
            setCart([...cart, { ...item, quantity: 1 }]);
        }
    };

    // 4. Decrease / Remove Quantity
    const removeFromCart = (item) => {
        const exist = cart.find(x => x._id === item._id);
        if (exist.quantity === 1) {
            setCart(cart.filter(x => x._id !== item._id));
        } else {
            setCart(cart.map(x => x._id === item._id ? { ...exist, quantity: exist.quantity - 1 } : x));
        }
    };

    // 5. Place Order
    const checkout = async () => {
        if (cart.length === 0) return alert("Your cart is empty!");
        const orderData = {
            studentId,
            items: cart.map(i => ({ foodItemId: i._id, name: i.name, quantity: i.quantity })),
            totalAmount: cart.reduce((a, c) => a + c.price * c.quantity, 0)
        };

        try {
            await axios.post(`${API_URL}/orders/place`, orderData);
            alert("Order Successful!");
            setCart([]);
        } catch (err) {
            alert("Checkout failed. Check your connection.");
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '1200px', margin: 'auto', fontFamily: 'sans-serif' }}>
            
            {/* SEARCH & CATEGORY BAR */}
            <div style={{ background: '#fff', padding: '20px', borderRadius: '15px', marginBottom: '30px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
                <input 
                    type="text" 
                    placeholder="🔍 Search for Biryani, Samosa..." 
                    style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', marginBottom: '15px', boxSizing: 'border-box' }}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '5px' }}>
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            style={{
                                padding: '8px 20px', borderRadius: '20px', border: 'none', cursor: 'pointer',
                                background: selectedCategory === cat ? '#00d4ff' : '#eee',
                                color: selectedCategory === cat ? '#fff' : '#555',
                                fontWeight: 'bold', transition: '0.3s', whiteSpace: 'nowrap'
                            }}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
                
                {/* MENU GRID */}
                <div style={{ flex: 3, minWidth: '300px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
                        {filteredItems.map(item => (
                            <div key={item._id} style={{ 
                                background: '#fff', padding: '20px', borderRadius: '15px', textAlign: 'center',
                                position: 'relative',
                                border: item.isSpecial ? '3px solid #FFD700' : '1px solid #eee',
                                boxShadow: item.isSpecial ? '0 8px 15px rgba(255, 215, 0, 0.2)' : 'none',
                                opacity: item.isAvailable ? 1 : 0.5,
                                filter: item.isAvailable ? 'none' : 'grayscale(0.8)'
                            }}>
                                {item.isSpecial && (
                                    <span style={{ position: 'absolute', top: '-10px', left: '10px', background: '#FFD700', padding: '2px 8px', borderRadius: '5px', fontSize: '10px', fontWeight: 'bold' }}>
                                        SPECIAL
                                    </span>
                                )}
                                <small style={{ color: '#888', textTransform: 'uppercase', fontSize: '10px' }}>{item.category}</small>
                                <h4 style={{ margin: '5px 0' }}>{item.name}</h4>
                                <p style={{ fontWeight: 'bold', color: '#28a745' }}>₹{item.price}</p>
                                
                                {item.isAvailable ? (
                                    <button 
                                        onClick={() => addToCart(item)}
                                        style={{ width: '100%', padding: '8px', borderRadius: '5px', border: 'none', background: '#00d4ff', color: '#fff', cursor: 'pointer', fontWeight: 'bold' }}
                                    >
                                        Add to Cart
                                    </button>
                                ) : (
                                    <button disabled style={{ width: '100%', padding: '8px', borderRadius: '5px', border: 'none', background: '#ccc', color: '#666' }}>
                                        Out of Stock
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* EDITABLE CART SECTION */}
                <div style={{ flex: 1, minWidth: '300px' }}>
                    <div style={{ background: '#fff', padding: '20px', borderRadius: '15px', position: 'sticky', top: '20px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
                        <h3 style={{ marginTop: 0 }}>Your Cart 🛒</h3>
                        <hr style={{ border: '0.1px solid #eee' }} />
                        
                        {cart.length === 0 ? (
                            <p style={{ color: '#999', textAlign: 'center' }}>Tray is empty</p>
                        ) : (
                            <>
                                {cart.map(item => (
                                    <div key={item._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                                        <div>
                                            <div style={{ fontWeight: 'bold', fontSize: '14px' }}>{item.name}</div>
                                            <div style={{ fontSize: '12px', color: '#28a745' }}>₹{item.price * item.quantity}</div>
                                        </div>
                                        
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#f8f9fa', padding: '5px 10px', borderRadius: '20px' }}>
                                            <button onClick={() => removeFromCart(item)} style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#ff4d4d', fontWeight: 'bold' }}>−</button>
                                            <span style={{ fontSize: '14px', fontWeight: 'bold' }}>{item.quantity}</span>
                                            <button onClick={() => addToCart(item)} style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#28a745', fontWeight: 'bold' }}>+</button>
                                        </div>
                                    </div>
                                ))}
                                
                                <div style={{ borderTop: '2px solid #eee', marginTop: '15px', paddingTop: '10px', fontWeight: 'bold', display: 'flex', justifyContent: 'space-between' }}>
                                    <span>Total:</span>
                                    <span>₹{cart.reduce((a, c) => a + c.price * c.quantity, 0)}</span>
                                </div>
                                
                                <button 
                                    onClick={checkout}
                                    style={{ width: '100%', marginTop: '20px', padding: '12px', background: '#28a745', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}
                                >
                                    Checkout
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MenuList;