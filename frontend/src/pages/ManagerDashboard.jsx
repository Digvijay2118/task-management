import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import CreateTask from '../components/CreateTask';
import socket from '../services/socket';
import { toast } from 'react-toastify';
import TaskList from '../components/TaskList';
import api from '../services/api';

const ManagerDashboard = () => {
    const { user } = useAuth()
    const [tasks, setTasks] = useState([])

    useEffect(() => {
        const fetchTasks = async () => {
            const res = await api.get(`/tasks/manager/${user._id}`);
            setTasks(res.data)
        }
        if (user?._id) fetchTasks()
    }, [user])

    useEffect(() => {
        if (!user?._id) return;
        socket.emit("register", user._id);

        socket.on("taskCompleted", (data) => {
            toast.info(data.message)

            setTasks((prevTasks) => prevTasks.map(task => task._id === data.task._id ? data.task : task))
        })

        return () => { socket.off("taskCompleted") }
    }
        , [user])


    return (
        <div className="container">
            <h2>Manager Dashboard</h2>
            <div className="card">
                <CreateTask onTaskCreated={(newTask) => setTasks((prevTasks) => [...prevTasks, newTask])} />
            </div>
            <TaskList tasks={tasks} role="manager" />
        </div>
    )
}

export default ManagerDashboard;