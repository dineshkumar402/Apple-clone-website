import React from "react";

const Button = () => {
  return (
    <div>
      <button className="bg-blue-600 m-2 rounded-3xl p-2 px-4">
        Learn more
      </button>
      <button className="border border-blue-400  hover:bg-blue-500 hover:text-white text-blue-500  rounded-3xl p-2 px-4">
        Buy
      </button>
    </div>
  );
};

export default Button;