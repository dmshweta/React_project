import React from "react";

const Title = ({ title, desc }) => {
  return (
    <div className="text-center max-w-2xl mx-auto">
      <h2 className="text-3xl sm:text-4xl font-semibold text-gray-800 dark:text-white">
        {title}
      </h2>
      <p className="max-w-lg text-center text-gray-500 dark:text-white/75 mb-6">
        {desc}
      </p>
    </div>
  );
};

export default Title;
