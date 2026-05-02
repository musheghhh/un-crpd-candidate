import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Layout from "./components/Layout";
import Home from "./components/Home";
import About from "./components/About";
import Priorities from "./components/Priorities";
import CV from "./components/CV";
import QA from "./components/QA";
import Contact from "./components/Contact";
import Accessibility from "./components/Accessibility";
import Privacy from "./components/Privacy";
import Transcript from "./components/Transcript";

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/priorities" element={<Priorities />} />
          <Route path="/cv" element={<CV />} />
          <Route path="/qa" element={<QA />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/accessibility" element={<Accessibility />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/transcript" element={<Transcript />} />
        </Routes>
      </Layout>
    </Router>
  );
}
