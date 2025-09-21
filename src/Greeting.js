import React from "react";

function Greeting(props) {
  return (
    <div className="text-center p-6">
      {/* Highlighted text */}
      <h1 className="bg-yellow-300 text-black text-4xl font-bold p-2 rounded-lg inline-block shadow-md">
        {props.helloText}
      </h1>

      {/* Normal welcome message */}
      <p className="text-2xl text-gray-800 mt-4">{props.welcomeText}</p>
    </div>
  );
}

export default Greeting;
