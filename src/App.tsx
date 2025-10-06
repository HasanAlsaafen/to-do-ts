import ListHolder from "./components/ListHolder";
import tasks from "./data/data";
import type { Task } from "./lib/types";
import { useState, useEffect } from "react";
export default function App() {
  const [taskList, setTaskList] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState("");
  useEffect(() => {
    if (localStorage.getItem("tasks")) {
      const storedTasks = localStorage.getItem("tasks");
      if (storedTasks) {
        setTaskList(JSON.parse(storedTasks));
      }
    } else {
      setTaskList(tasks);
      localStorage.setItem("tasks", JSON.stringify(tasks));
    }
  }, [taskList]);
  const handleAddTask = () => {
    const addedTask: Task = {
      id: Date.now(),
      text: newTask,
      completed: false,
    };
    setTaskList([...taskList, addedTask]);

    localStorage.setItem("tasks", JSON.stringify([...taskList, addedTask]));
  };
  return (
    <div className="flex w-screen h-screen align-middle justify-center bg-gray-100">
      <ListHolder
        value={newTask}
        tasks={taskList}
        onChange={(e) => setNewTask(e.currentTarget.value)}
        onAddTask={handleAddTask}
        onDeleteTask={(id) => {
          const updatedTasks = taskList.filter((task) => task.id !== id);
          setTaskList(updatedTasks);
          localStorage.setItem("tasks", JSON.stringify(updatedTasks));
        }}
        onToggleTask={(id) => {
          const updatedTasks = taskList.map((task) =>
            task.id === id ? { ...task, completed: !task.completed } : task
          );
          setTaskList(updatedTasks);
          localStorage.setItem("tasks", JSON.stringify(updatedTasks));
        }}
      />
    </div>
  );
}
