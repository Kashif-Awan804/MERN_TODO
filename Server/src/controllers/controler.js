const Todo = require('../model/todo');

// Create a new todo

async function createTodo(req, res) {
    try {
        const { title, description, dueDate } = req.body;
        const newTodo = new Todo({ title, description, dueDate });
        const savedTodo = await newTodo.save();
        res.status(201).json(savedTodo);
    } catch (error) {
        res.status(500).json({ error: 'Failed to create todo' });
    }
}

// Get all todos
async function getTodos(req, res) {
    try {
        const todos = await Todo.find().sort({ createdAt: -1 });
        res.status(200).json(todos);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch todos' });
    }
}

// Update a todo
async function updateTodo(req, res) {
    try {
        const { id } = req.params;
        const updates = req.body;
        const updatedTodo = await Todo.findByIdAndUpdate(id, updates, { new: true });
        if (!updatedTodo) {
            return res.status(404).json({ error: 'Todo not found' });
        }
        res.status(200).json(updatedTodo);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to update todo' });
    }
}

// Delete a todo
async function deleteTodo(req, res) {
    try {
        const { id } = req.params;
        const deletedTodo = await Todo.findByIdAndDelete(id);
        if (!deletedTodo) {
            return res.status(404).json({ error: 'Todo not found' });
        }
        res.status(200).json({ message: 'Todo deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete todo' });
    }
}

module.exports = {
    createTodo,
    getTodos,
    updateTodo,
    deleteTodo,
};
