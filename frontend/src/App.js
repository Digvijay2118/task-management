import React from 'react';
import { Routes, Route } from 'react-router-dom'; 
import {ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Login from './pages/Login';
import ManagerDashboard from './pages/ManagerDashboard';
import EmployeeDashboard from './pages/EmployeeDashboard';
import ProtectedRoute from './components/ProtectedRoute';
import './App.css';

function App() {
  return (
   <>
   <ToastContainer/>
   <Routes>
    <Route path="/login" element={<Login/>}/>
    <Route path="/manager" element={<ProtectedRoute role="manager"><ManagerDashboard/></ProtectedRoute>}/>
    <Route path="/employee" element={<ProtectedRoute role="employee"><EmployeeDashboard/></ProtectedRoute>}/>
   </Routes>
   </>
  );
}

export default App;
