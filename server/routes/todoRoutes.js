const express = require('express');
const router = express.Router();
const todoController = require('../controllers/todoController');

// All handlers here are now defined in the controller above
router.get('/', todoController.getTodos);
router.post('/', todoController.createTodo);
router.put('/:id', todoController.updateTodo);
router.delete('/:id', todoController.deleteTodo);

module.exports = router;