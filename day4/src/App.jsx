import { Link, Route, Routes } from "react-router";
import "./App.css";
import About from "./About.jsx";
import Contact from "./Contact.jsx";
import Home from "./Home.jsx";
import Menu from "./Menu.jsx";

function NotFound() {
  return (
    <section className="page">
      <h1>페이지 없음</h1>
      <p>등록되지 않은 주소입니다.</p>
      <Link className="text-link" to="/">
        Home으로 이동
      </Link>
    </section>
  );
}

function App() {
  return (
    <main className="app">
      <Menu />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
  );
}

export default App;
