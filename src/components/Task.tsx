import React from "react";
import TaskList from "./TaskList";

const Task = () => {
  return (
    <>
      <div className="flex flex-col items-center mt-10 mx-auto">
        <div className="bg-gray-200 shadow-2xl rounded-xl p-5 min-w-1/4">
          <h1 className="text-2xl font-bold text-center uppercase text-blue-600 mb-5  ">
            Task Manger Ts
          </h1>
          <div className="flex flex-col gap-5">
            <input
              type="text"
              placeholder="Enter Task Title..."
              className="px-4 py-2 rounded-lg ring-2 ring-blue-500 focus:ring-blue-800 focus:outline-none transition-all duration-200 shadow-sm hover:shadow-md w-full text-gray-700 placeholder-gray-400"
            />
            <textarea
              name="description"
              rows={5}
              id="description"
              placeholder="Enter Description..."
              className="px-4 py-2 rounded-lg ring-2 ring-blue-500 focus:ring-blue-800 focus:outline-none transition-all duration-200 shadow-sm hover:shadow-md w-full text-gray-700 placeholder-gray-400 resize-none"
            ></textarea>
            <button className="bg-blue-600 font-serif text-white uppercase font-semibold text-xl rounded py-2">
              Add Task
            </button>
          </div>
        </div>

        <div>
          <TaskList />
        </div>
      </div>
    </>
  );
};

export default Task;
