import Todo from "../models/Todo.js";

// GET TODOS
export const getTodos = async (req, res) => {
  try {
    const todos = await Todo.find({ userId: req.user.id });
    res.json(todos);
  } catch {
    res.status(500).json({ message: "Error fetching todos" });
  }
};


// ADD TODO
export const addTodo = async (req, res) => {
  try {
    const { text, isComplete, priority, time } = req.body;

    if (!text || text.trim() === "") {
      return res.status(400).json({ message: "Text is required" });
    }

    const todo = await Todo.create({
      text,
      isComplete: isComplete || false,
      priority: priority || "medium",
      time,
      userId: req.user.id
    });

    res.json(todo);
  } catch {
    res.status(500).json({ message: "Error adding todo" });
  }
};


// CLEAR ALL
export const clearAllTodos = async (req, res) => {
  try {
    await Todo.deleteMany({ userId: req.user.id });
    res.json({ message: "All todos deleted" });
  } catch {
    res.status(500).json({ message: "Error deleting all" });
  }
};


// DELETE
export const deleteTodo = async (req, res) => {
  try {
    const deleted = await Todo.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!deleted) {
      return res.status(404).json({ message: "Todo not found" });
    }

    res.json({ message: "Deleted successfully" });
  } catch {
    res.status(500).json({ message: "Error deleting" });
  }
};


// TOGGLE
export const toggleTodo = async (req, res) => {
  try {
    const todo = await Todo.findOne({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    todo.isComplete = !todo.isComplete;
    await todo.save();

    res.json(todo);
  } catch {
    res.status(500).json({ message: "Error updating" });
  }
};


// EDIT
export const editTodo = async (req, res) => {
  try {
    const { text, priority } = req.body;

    if (!text || text.trim() === "") {
      return res.status(400).json({ message: "Text is required" });
    }

    const updatedTodo = await Todo.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { text, priority },
      { new: true }
    );

    if (!updatedTodo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    res.json(updatedTodo);
  } catch {
    res.status(500).json({ message: "Error updating todo" });
  }
};