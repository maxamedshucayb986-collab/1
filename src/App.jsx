// App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./Alwax/Header";
import Home from "./Pages/Home";
import Menu from "./Pages/Menu";
import About from "./Pages/About";
import Book from "./Pages/Book";
import Contact from "./Pages/Contact";

export default function App() {
  return (
    <Router>
      <div className="bg-white text-gray-900 font-sans">
        <Header />

        <main className="pt-20">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/about" element={<About />} />
            <Route path="/book" element={<Book />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
