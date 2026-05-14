const tasks = require("../data/tasks");

// Wszystkie zadania
const getAllTasks = (req, res) => {
  res.json(tasks);
};

// Zadanie o konkretnym id
const getTaskById = (req, res) => {
  const id = parseInt(req.params.id);
  const task = tasks.find(t => t.id === id);

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  res.json(task);
};

//dodanie zadania - zapis do pamięci RAM, nie do bazy, zniknie po odświeżeniu
//testowane za pomocą rozszerzenia vs code thunder client
const createTask = (req, res) => {
   
    // to samo co - "const title = req.body.title;"
    const { title } = req.body;

  //walidacja tytułu  
  if (!title || title.trim() === "") {
    //kod 400 - błąd po stronie klienta
    return res.status(400).json({ message: "Title is required" });
  }

  const newTask = {
    id: tasks.length + 1,
    title,
    completed: false
  };

  tasks.push(newTask);

  res.status(201).json(newTask);
};

// update zadania
const updateTask = (req, res) => {
  const id = parseInt(req.params.id);
  
  //pobranie danych do aktualizacji
  const { title, completed } = req.body;

  const task = tasks.find(t => t.id === id);

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  //obsługa częściowej aktualizacji
  if (title !== undefined) task.title = title;
  if (completed !== undefined) task.completed = completed;

  res.json({ message: "Task updated", task });
};

// usunięcie zadania
const deleteTask = (req, res) => {
  const id = parseInt(req.params.id);

  const index = tasks.findIndex(t => t.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Task not found" });
  }

  //tablica usuniętych elementów
  const deleted = tasks.splice(index, 1);

  res.json({ message: "Task deleted", task: deleted[0] });
};

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
};