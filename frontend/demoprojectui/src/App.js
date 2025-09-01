import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Registration from "./components/Registration/Registration";
import Login from "./components/Login/Login";
import Homepage from "./components/Homepage/Homepage";
import Products from "./components/Products/Products";
import "./App.css";
function App() {
  return (
    <Router>
      <div>
        <Routes>
          <Route path="/Registration" element={<Registration/>} />
          <Route path="/Login" element={<Login />} />
          <Route path="/Homepage" element={<Homepage />} />
         <Route path="/Products" element={<Products />} />
         
        </Routes>
      </div>
    </Router>
  );
}

export default App;
