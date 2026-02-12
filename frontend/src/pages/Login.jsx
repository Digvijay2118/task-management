import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const Login = () => {
    const [users, setUsers] = useState([]);
    const { login } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await api.get("/tasks/users");
                setUsers(res.data);
            } catch (error) {
                console.error("Error fetching users:", error);
            }
        };
        fetchUsers();
    }, []);

    const handleLogin = (user) => {
        login(user);
        if (user.role === "manager") navigate("/manager");
        else navigate("/employee");
    };

    const managers = users.filter(u => u.role === "manager");
    const employees = users.filter(u => u.role === "employee");

    return (
        <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
            <div className="card" style={{ width: '100%', maxWidth: '600px', textAlign: 'center' }}>
                <h2>Select User to Login</h2>

                <div style={{ display: 'flex', gap: '2rem', justifyContent: 'space-around', textAlign: 'left' }}>
                    <div style={{ flex: 1 }}>
                        <h3>Managers</h3>
                        {managers.map(user => (
                            <button
                                key={user._id}
                                className="btn"
                                style={{ width: '100%', marginBottom: '0.5rem', backgroundColor: '#e0e7ff', color: '#3730a3', textAlign: 'left' }}
                                onClick={() => handleLogin(user)}
                            >
                                {user.name}
                            </button>
                        ))}
                    </div>

                    <div style={{ flex: 1 }}>
                        <h3>Employees</h3>
                        {employees.map(user => (
                            <button
                                key={user._id}
                                className="btn"
                                style={{ width: '100%', marginBottom: '0.5rem', backgroundColor: '#f3f4f6', textAlign: 'left' }}
                                onClick={() => handleLogin(user)}
                            >
                                {user.name}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;