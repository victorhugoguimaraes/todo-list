export const Task = (props) => {
  return (
    <div
      className={`flex items-center justify-between bg-stone-700 hover:bg-stone-600 p-3 mb-3 rounded-2xl shadow-md transition-all duration-300`}
    >
      <label className="flex items-center gap-3 w-full cursor-pointer">
        <input
          type="checkbox"
          checked={props.completed}
          onChange={() => props.toggleComplete(props.id)}
          className="appearance-none w-6 h-6 border-2 border-green-500 rounded-md flex-shrink-0
                     checked:bg-green-500 checked:border-green-600 relative cursor-pointer
                     transition-all duration-300"
        />
        <span
          className={`absolute ml-[5px] text-white text-sm pointer-events-none transition-opacity duration-200 ${
            props.completed ? "opacity-100" : "opacity-0"
          }`}
        >
          ✔
        </span>

        <h1
          className={`text-lg font-semibold transition-all duration-300 ${
            props.completed
              ? "line-through text-stone-400"
              : "text-stone-100"
          }`}
        >
          {props.taskName}
        </h1>
      </label>

      <button
        onClick={() => props.removeTask(props.id)}
        className="bg-gradient-to-r from-red-800 to-red-600 hover:from-red-700 hover:to-red-500 
                   text-white font-bold py-1 px-3 rounded-lg shadow-sm transition-all duration-200 hover:scale-105"
      >
        ✖
      </button>
    </div>
  );
};
