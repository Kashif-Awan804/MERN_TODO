const express = require('express');
const router = express.Router();
const {createTodo, getTodos, updateTodo, deleteTodo} = require('../controllers/controler');

// Routes
// Create a new todo
router.post('/todos', createTodo)
// Get all todos
// GET /api/todos
router.get('/todos', getTodos)
// Update a todo
router.put('/todos/:id', updateTodo)
// Delete a todo
router.delete('/todos/:id', deleteTodo)

module.exports = router;