import { TodoService } from "../services/todoService.js";
import { ValidationError } from "../errors/ValidationError.js";

export const getAllTodos = async (req, res) => {
  const todos = await TodoService.getAllTodo(req.userId);
  return res.status(200).json(todos);
};

export const getTodosById = async (req, res) => {
  const id = req.params.id;
  const todo = await TodoService.getById(id, req.userId);
  if (!todo) {
    return res.status(404).json({ message: "To-do Item not found" });
  }

  return res.status(200).json(todo);
};

export const createTodo = async (req, res, next) => {
  try {
    const data = req.body ?? {};
    const createdTodo = await TodoService.createTodo(data, req.userId);
    return res.status(201).json({
      message: "To-do Created Successfully",
      data: createdTodo,
    });
  } catch (error) {
    if (error instanceof ValidationError) {
      return res.status(error.statusCode).json({
        message: error.message,
      });
    }
    next(error);
  }
};

export const updateTodo = async (req, res, next) => {
  try {
    const id = req.params.id;
    const data = req.body ?? {};
    const updatedTodo = await TodoService.updateTodo(id, req.userId, data);
    if (!updatedTodo)
      return res.status(404).json({
        message: "To-do item not found",
      });
    return res.status(200).json({
      message: "To-do item updated successfully",
      data: updatedTodo,
    });
  } catch (err) {
    if (err instanceof ValidationError) {
      return res.status(400).json({
        message: err.message,
      });
    }
    next(err);
  }
};

export const deleteTodo = async (req, res) => {
  const id = req.params.id;
  const deletedTodo = await TodoService.deleteTodo(id, req.userId);
  if (!deletedTodo) {
    return res.status(404).json({
      message: "To-do item not found",
    });
  }
  return res.status(204).send();
};
