import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/navbar';
import Login from './components/login';
import MenuList from './components/menuList';
import AdminDashboard from './components/AdminDashboard';
import MyOrders from './components/myorders';

function App() {
  const user = localStorage.getItem('studentId');

  return (
    <Router>
      <div className="App">
        {/* Only show Navbar if logged in */}
        {user && <Navbar />} 

        <Routes>
          {/* 1. Login Page */}
          <Route path="/" element={<Login />} />

          {/* 2. Admin Portal: ONLY for 'admin' */}
          <Route 
            path="/admin" 
            element={
              user === 'admin' ? <AdminDashboard /> : <Navigate to="/" />
            } 
          />

          {/* 3. Student Menu: ONLY for students (not admin) */}
          <Route 
            path="/menu" 
            element={
              user && user !== 'admin' ? <MenuList /> : <Navigate to={user === 'admin' ? "/admin" : "/"} />
            } 
          />

          {/* 4. Student Orders: ONLY for students (not admin) */}
          <Route 
            path="/my-orders" 
            element={
              user && user !== 'admin' ? <MyOrders /> : <Navigate to={user === 'admin' ? "/admin" : "/"} />
            } 
          />

          {/* 5. Catch-all: Redirect to Login */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;