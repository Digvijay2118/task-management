
import React, { useEffect, useState } from 'react';
import socket from "../services/socket"
import { toast } from "react-toastify"
import { useAuth } from "../context/AuthContext"
import TaskList from "../components/TaskList"
import api from "../services/api"
const EmployeeDashboard = () => {

    const { user } = useAuth();
    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        if (!user?._id) return;
        const fetchTasks = async () => {
            try {
                const response = await api.get(`/tasks/employee/${user._id}`);
                setTasks(response.data);
            } catch (err) {
                console.error("Error fetching tasks:", err);
            }
        }
        fetchTasks();
    }, [user])

    useEffect(() => {
        if (!user?._id) return;
        socket.emit("register", user._id);

        socket.on("taskAssigned", (data) => {
            toast.success(data.message)
            setTasks(prevTasks => [...prevTasks, data.task])
        })


        return () => { socket.off("TaskAssigned"); }
    }, [user])

    const handleTaskUpdated = (updatedTask) => {
        setTasks(prevTasks => prevTasks.map(task => task._id === updatedTask._id ? updatedTask : task))
    }

    return (
        <div className="container">
            <h2>Employee Dashboard</h2>
            <div className="card">
                <TaskList tasks={tasks} role="employee" onTaskUpdated={handleTaskUpdated} />
            </div>
        </div>
    )
}

export default EmployeeDashboard;