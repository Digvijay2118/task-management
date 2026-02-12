import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { toast } from "react-toastify";

const CreateTask = ({ onTaskCreated }) => {
    const { user } = useAuth()
    const navigate = useNavigate()
    const [title, setTitle] = useState("")
    const [employeeID, setEmployeeID] = useState("")
    const [employee, setEmployee] = useState([])

    useEffect(() => {
        const fetchEmployees = async () => {
            const res = await api.get("/tasks/employees")
            setEmployee(res.data)
        }
        fetchEmployees()
    }, [])

    useEffect(() => {
        if (!user) {
            navigate('/login')
        }
    }, [user, navigate])

    const createTask = async () => {
        const res = await api.post("/tasks", {
            title,
            description: "New Task",
            assignTo: employeeID,
            assignedBy: user._id
        })
        toast.success("Task Created Successfully")
        if (onTaskCreated) {
            onTaskCreated(res.data)
        }
        setTitle("") // Clear input
        setEmployeeID("") // Clear selection
    }
    return (
        <div style={{ marginBottom: '2rem' }}>
            <h3>Create Task</h3>
            <input type="text" placeholder="Task Title" value={title} onChange={(e) => setTitle(e.target.value)} />

            <select
                value={employeeID} onChange={(e) => setEmployeeID(e.target.value)}>
                <option value="">Select Employee</option>
                {employee.map(emp => (
                    <option key={emp._id} value={emp._id}>{emp.name}</option>
                ))}
            </select>
            <button className="btn btn-primary" onClick={createTask}>Assign</button>
        </div>
    )
}

export default CreateTask