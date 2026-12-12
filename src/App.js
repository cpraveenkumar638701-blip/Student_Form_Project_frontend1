
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./loginpages/Login";
import Studentform from "./Register/Studentform";
import Studentlist from "./Register/Studentlist";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/Studentform" element={<Studentform />} />

        <Route path="/Studentlist" element={<Studentlist />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
