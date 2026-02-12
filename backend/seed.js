import mongoose from "mongoose";
import User from "./models/User.js";

const seedData = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/taskmanager");
        console.log("MongoDB connected for seeding");


        await User.deleteMany({});

        const employees = [
            {
                name: "Alice Johnson",
                email: "alice@example.com",
                password: "password123",
                role: "employee",
            },
            {
                name: "Bob Smith",
                email: "bob@example.com",
                password: "password123",
                role: "employee",
            },
            {
                name: "Charlie Brown",
                email: "charlie@example.com",
                password: "password123",
                role: "manager",
            },
        ];

        await User.insertMany(employees);
        console.log("Dummy employees inserted successfully");

        mongoose.connection.close();
    } catch (error) {
        console.error("Error seeding data:", error);
        process.exit(1);
    }
};

seedData();
