import { TodoModel } from "../models/todoModel.js";

export const TodoService = {
  getAllTodo: (userId) => {
    return TodoModel.findAll({ where: { userId } });
  },

  getById: (id, userId) => {
    return TodoModel.findOne({ where: { id, userId } });
  },

  createTodo: (data, userId) => {
    return TodoModel.create({
      userId,
      title: data.title,
      deadline: data.deadline,
      isUrgent: data.isUrgent,
    });
  },

  updateTodo: async (id, userId, data) => {
    const todo = await TodoModel.findOne({ where: { id, userId } });
    if (!todo) return null;

    if (data.title !== undefined) {
      todo.title = data.title;
    }

    if (data.deadline !== undefined) {
      todo.deadline = data.deadline;
    }

    if (data.isUrgent !== undefined) {
      todo.isUrgent = data.isUrgent;
    }
    await todo.save();
    return todo;
  },

  deleteTodo: async (id, userId) => {
    const todo = await TodoModel.findOne({ where: { id, userId } });
    if (!todo) return null;
    await todo.destroy();
    return todo;
  },
};
