import mongoose from "mongoose";
import Task from "./models/Task.js";
import User from "./models/User.js";

const checkData = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/taskmanager");
        console.log("MongoDB connected");

        const tasks = await Task.find({});
        console.log("--- TASKS ---");
        console.log(JSON.stringify(tasks, null, 2));

        const users = await User.find({});
        console.log("--- USERS ---");
        users.forEach(u => console.log(`${u.role}: ${u.name} (${u._id})`));

        mongoose.connection.close();
    } catch (error) {
        console.error("Error:", error);
        process.exit(1);
    }
};

checkData();
