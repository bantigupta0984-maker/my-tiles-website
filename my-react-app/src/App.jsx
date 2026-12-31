import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function Home() {
  return <h1>Welcome to Home Page</h1>;
}

function About() {
  return <h1>This is About Page</h1>;
}

function Services() {
  return <h1>Our Services</h1>;
}

function Contact() {
  return <h1>Contact Us</h1>;
}

function App() {
  return (
    <BrowserRouter>

      <nav className="navbar navbar-dark bg-dark p-3">
        <div className="container">

          <Link className="navbar-brand" to="/">
            My Website
          </Link>

          <div className="d-flex gap-4">
            <Link className="text-white" to="/">Home</Link>
            <Link className="text-white" to="/about">About</Link>
            <Link className="text-white" to="/services">Services</Link>
            <Link className="text-white" to="/contact">Contact</Link>
          </div>

        </div>
      </nav>

      <div className="container text-center mt-5">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>

    </BrowserRouter>
  );
}

export default App;