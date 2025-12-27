import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Conatct from "./pages/Conatct";
import Navbar from "./components/Navbar";
import About from "./pages/About";
import Footer from "./components/Footer";

const App = () => {
  return (
    <>
      <Navbar />
      <div className="max-h-screen">
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/contact" element={<Conatct />}></Route>
          <Route path="/about" element={<About />}></Route>
        </Routes>
      </div>
      <Footer/>
    </>
  );
};

export default App;
