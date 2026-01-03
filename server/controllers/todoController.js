const Todo = require('../models/Todo');

// 1. GET ALL TODOS
exports.getTodos = async (req, res) => {
    try {
        const todos = await Todo.find();
        res.status(200).json(todos);
    } catch (err) {
        console.error("❌ Fetch Error:", err.message);
        res.status(500).json({ message: err.message });
    }
};

// 2. CREATE NEW TODO
exports.createTodo = async (req, res) => {
    try {
        console.log("Backend received:", req.body);
        const newTodo = new Todo({ 
            task: req.body.task,
            completed: false 
        });
        const savedTodo = await newTodo.save();
        console.log("✅ Saved to Atlas:", savedTodo);
        res.status(201).json(savedTodo);
    } catch (err) {
        console.error("❌ Save Error:", err.message);
        res.status(400).json({ message: err.message });
    }
};

// 3. UPDATE TODO (Toggle Complete)
exports.updateTodo = async (req, res) => {
    try {
        const updatedTodo = await Todo.findByIdAndUpdate(
            req.params.id, 
            { completed: req.body.completed }, 
            { new: true }
        );
        res.status(200).json(updatedTodo);
    } catch (err) {
        console.error("❌ Update Error:", err.message);
        res.status(400).json({ message: err.message });
    }
};

// 4. DELETE TODO
exports.deleteTodo = async (req, res) => {
    try {
        await Todo.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Task deleted successfully" });
    } catch (err) {
        console.error("❌ Delete Error:", err.message);
        res.status(500).json({ message: err.message });
    }
};