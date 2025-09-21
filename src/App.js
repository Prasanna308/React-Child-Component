import React from "react";
import Greeting from "./Greeting";

function App() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      {/* Passing props to child */}
      <Greeting 
        helloText="Hello Nani" 
        welcomeText="Welcome to Aswin Sir class"
      />
    </div>
  );
}

export default App;
