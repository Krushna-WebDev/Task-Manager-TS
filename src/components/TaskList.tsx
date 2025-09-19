import React from "react";

const TaskList = () => {
  return (
    <>
      <div className="mx-auto max-w-7xl mt-10">
        <h1 className="text-2xl font-bold my-5">Recent Task</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <div className="bg-white p-6 rounded-lg shadow-lg transition-all duration-300 border border-gray-200">
            <div className="flex justify-between items-center mb-4">
              <h1 className="text-xl font-bold text-gray-800">Title</h1>
            </div>
            <p className="text-gray-600 bg-gray-50 p-4 rounded-md text-sm leading-relaxed">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Deserunt
              officiis voluptas rem blanditiis, eum, enim doloremque ipsa
              adipisci necessitatibus, ad rerum nesciunt magni officia ullam?
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default TaskList;
