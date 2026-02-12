import mongoose from "mongoose";
import User from "./models/User.js";

const checkDB = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/taskmanager");
        console.log("MongoDB connected");

        const users = await User.find({});
        console.log("All Users:", users);

        const employees = await User.find({ role: "employee" });
        console.log("Employees:", employees);

        mongoose.connection.close();
    } catch (error) {
        console.error("Error checking DB:", error);
        process.exit(1);
    }
};

checkDB();
