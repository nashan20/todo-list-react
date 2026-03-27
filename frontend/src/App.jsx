import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Todo from "./components/Todo";
import Login from "./pages/Login";
import Register from "./pages/Register";

const App = () => {
  return (
    <Router>
      <div className="bg-gradient-to-br from-purple-500 to-orange-500 min-h-screen flex items-center justify-center">
        
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<Todo />} />
        </Routes>

      </div>
    </Router>
  );
};

export default App;