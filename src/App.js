import "./App.css";
import About from "./Components/About";
import AddBook from "./Components/AddBook";
import Committee from "./Components/Committee";
import Contact from "./Components/Contact";
import Department from "./Components/Department";
import Footer from "./Components/Footer";
import Home from "./Components/Home";
import Library from "./Components/Library";
import Project from "./Components/Project";
import SingleDepartment from "./Components/SingleDepartment";
import TopNav from "./Components/TopNav";
import "./style.css";

import { Route, BrowserRouter as Router, Routes } from "react-router-dom";

function App() {
  return (
    <div className="App">
      <Router>
        <TopNav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/library" element={<Library />} />
          <Route path="/projects" element={<Project />} />
          <Route path="/departments" element={<Department />} />
          <Route path="/committees" element={<Committee />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/department/:dname" element={<SingleDepartment />} />
          <Route path="/library/add" element={<AddBook />} />
          <Route path="/library/update/:bookid" element={<AddBook />} />
          <Route path="/about-us" element={<About />} />
        </Routes>
        <Footer />
      </Router>
    </div>
  );
}

export default App;
