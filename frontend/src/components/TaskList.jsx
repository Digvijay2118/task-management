
import React from 'react';
import api from "../services/api"
import { toast } from 'react-toastify';

const TaskList = ({ tasks, role, onTaskUpdated }) => {

    const markComplete = async (id) => {
        try {
            const res = await api.put(`/tasks/${id}/complete`);
            toast.success("Task completed successfully");
            if (onTaskUpdated) {
                onTaskUpdated(res.data);
            }
        } catch (error) {
            console.error("Error completing task:", error);
            toast.error("Failed to complete task");
        }
    }


    return (
        <div>
            <h2>Task List</h2>
            {tasks.map((task) => (
                <div key={task._id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h4 style={{ margin: '0 0 0.5rem 0' }}>{task.title}</h4>
                        <p style={{ margin: 0, color: 'var(--text-secondary)' }}>Status: <span style={{ fontWeight: 'bold', color: task.status === 'completed' ? 'var(--success-color)' : 'var(--text-primary)' }}>{task.status}</span></p>
                    </div>

                    {role === "employee" && task.status === "pending" && (
                        <button className="btn btn-primary" onClick={() => markComplete(task._id)}>Mark as Completed</button>
                    )}
                </div>
            ))}</div>);
}

export default TaskList;