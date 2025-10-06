import type { TaskListProps } from "../lib/types";
export default function ListHolder(props: TaskListProps) {
  const { tasks } = props;
  return (
    <div className=" bg-gray-200 p-4 m-10 rounded-lg shadow-lg h-auto">
      <h1 className="text-3xl font-bold w-100 bg-blue-700 p-2 rounded-lg text-white">
        To do list
      </h1>
      <div className="mt-4">
        <div>
          <div className="flex space-x-2">
            <input
              type="text"
              value={props.value}
              onChange={props.onChange}
              className="flex-grow p-2 border border-gray-300 rounded-lg"
              placeholder="Add a new task..."
            />
            <button
              onClick={props.onAddTask}
              className="bg-blue-500 text-white p-2 rounded-lg"
            >
              Add
            </button>
          </div>
        </div>
      </div>
      {tasks.length === 0 ? (
        <p className="mt-4 text-gray-500">No tasks available</p>
      ) : null}
      <ul className="mt-4">
        {tasks.map((task) => (
          <li
            key={task.id}
            className="p-2 border-b border-gray-300 flex justify-between"
          >
            {task.text}{" "}
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => props.onToggleTask(task.id)}
            />
            <button
              onClick={() => props.onDeleteTask(task.id)}
              className="bg-red-500 text-white p-2 rounded-lg"
            >
              delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
