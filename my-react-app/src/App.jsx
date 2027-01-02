import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home-page">

      <div className="p-5 mb-4 bg-light rounded-3">
        <div className="container-fluid py-5">
          <h1 className="display-4 fw-bold">
            Welcome to Our Tiles Store
          </h1>

          <p className="col-md-8 fs-5">
            Discover beautiful and premium quality tiles
            for your dream home.
          </p>

          <a href="#collection" className="btn btn-dark btn-lg">
  Explore Our Collection
</a>
        </div>
      </div>

      <h2 className="mb-4"
        id="collection"> Our Tile Collection</h2>

      <div className="row g-4">

        <div className="col-md-4">
          <div className="card h-100">
         <img
  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600"
  className="card-img-top"
  alt="Floor Tiles"
/>
            <div className="card-body">
              <h4>Floor Tiles</h4>
              <p>Beautiful tiles for your floors.</p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100">
            <img
  src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=600"
  className="card-img-top"
  alt="Wall Tiles"
/>
            <div className="card-body">
              <h4>Wall Tiles</h4>
              <p>Modern designs for your walls.</p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100">
            <img
  src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=600"
  className="card-img-top"
  alt="Bathroom Tiles"
/>
            <div className="card-body">
              <h4>Bathroom Tiles</h4>
              <p>Stylish tiles for your bathroom.</p>
            </div>
          </div>
        </div>

      </div>
      <div className="mt-5 py-5">
  <h2 className="mb-4">Why Choose Us?</h2>

  <div className="row g-4">

    <div className="col-md-4">
      <div className="card h-100 p-4">
        <h4>Premium Quality</h4>
        <p>High-quality tiles for your dream home.</p>
      </div>
    </div>

    <div className="col-md-4">
      <div className="card h-100 p-4">
        <h4>Beautiful Designs</h4>
        <p>Modern and attractive tile collections.</p>
      </div>
    </div>

    <div className="col-md-4">
      <div className="card h-100 p-4">
        <h4>Customer Satisfaction</h4>
        <p>We value our customers and their trust.</p>
      </div>
    </div>

  </div>
</div>

    </div>
  );
}

function About() {
  return (
    <div className="container py-5 about-page">

      
<div className="row align-items-center g-4 mb-5">

  <div className="col-md-6">
    <img
      src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900"
      alt="Beautiful modern interior"
      className="img-fluid rounded-3"
      style={{
        width: "100%",
        height: "350px",
        objectFit: "cover",
        border: "2px solid #d4af37"
      }}
    />
  </div>

  <div className="col-md-6 text-start">
    <h2>Welcome to Our World</h2>
    <p>
      At Ashoka Trading Company, we believe
      beautiful spaces begin with quality products.
      Explore our collection of tiles, marble
      and paints for your dream home.
    </p>
  </div>

</div>

      
      <h2 className="mb-4">Who We Are</h2>

      <p className="mb-5">
        Ashoka Trading Company is a retail business located
        at Lakri Dargah, Siwan, Bihar. We offer tiles,
        marble and paint products for different home
        and construction needs.
      </p>

      <div className="row g-4">

        <div className="col-md-4">
          <div className="card h-100 p-4">
            <h3>Our Mission</h3>
            <p>
              To offer quality products and a
              satisfying shopping experience.
            </p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 p-4">
            <h3>Our Vision</h3>
            <p>
              To become a trusted destination
              for home improvement products.
            </p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 p-4">
            <h3>Our Promise</h3>
            <p>
              Quality, honesty and customer
              satisfaction in every interaction.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}

function Services() {
  return (
    <div className="container py-5">

      <h1 className="mb-3">
        Our Products & Services
      </h1>

      <p className="lead mb-5">
        Discover quality products for your dream home.
      </p>

      <div className="row g-4">

        <div className="col-md-4">
          <div className="card h-100">
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600"
              className="card-img-top"
              alt="Floor and Wall Tiles"
            />
            <div className="card-body p-4">
              <h3>Floor & Wall Tiles</h3>
              <p>
                Explore modern and beautiful tiles
                for floors, walls and bathrooms.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100">
            <img
              src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=600"
              className="card-img-top"
              alt="Marble Collection"
            />
            <div className="card-body p-4">
              <h3>Marble Collection</h3>
              <p>
                Discover elegant marble options
                for beautiful interiors.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100">
            <img
              src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=600"
              className="card-img-top"
              alt="Paint Collection"
            />
            <div className="card-body p-4">
              <h3>Paint Collection</h3>
              <p>
                Explore attractive colours
                for your home and spaces.
              </p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}



function Contact() {
  return (
    <div className="container py-5">

      <h1 className="mb-3">Contact Us</h1>

      <p className="lead mb-5">
        We are always happy to help you!
        Get in touch with Ashoka Trading Company.
      </p>

      <div className="row g-4">

        <div className="col-md-6">
          <div className="card h-100 p-4">
            <h3>Our Shop Details</h3>

            <p className="mt-4">
              <strong>Business Name:</strong><br />
              Ashoka Trading Company
            </p>

            <p>
              <strong>Address:</strong><br />
              Lakri Dargah, Siwan, Bihar
            </p>

            <p>
              <strong>Contact Number:</strong><br />
              +91 9939846959
            </p>

            <p>
              <strong>Products:</strong><br />
              Tiles, Marble & Paint
            </p>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card h-100 p-4">
            <h3>Get In Touch</h3>

            <p className="mt-4">
              Looking for beautiful tiles, marble
              or quality paints? Contact us today!
            </p>

            <a
              href="tel:+919939846959"
              className="btn btn-dark btn-lg mt-3"
            >
              Call Now
            </a>

            <a
              href="https://wa.me/919939846959"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-success btn-lg mt-3"
            >
              WhatsApp Us
            </a>

          </div>
        </div>

      </div>
    </div>
  );
}


function App() {
  const [message, setMessage] = useState('Connecting to backend...');

  useEffect(() => {
    fetch('http://localhost:5000/')
      .then(response => response.text())
      .then(data => setMessage(data))
      .catch(error => {
        console.error('Backend error:', error);
        setMessage('Backend connection failed!');
      });
  }, []);

  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark p-3">
  <div className="container">

    <Link className="navbar-brand fw-bold" to="/my-tiles-website/">
      ASHOKA TRADING COMPANY
    </Link>

    <div className="d-flex gap-4">
      <Link className="text-white text-decoration-none" to="/my-tiles-website/">Home</Link>
      <Link className="text-white text-decoration-none" to="/about">About</Link>
      <Link className="text-white text-decoration-none" to="/services">Services</Link>
      <Link className="text-white text-decoration-none" to="/contact">Contact</Link>
    </div>

  </div>
</nav>
    

      <div className="container text-center mt-5">
        <Routes>
          
          <Route path="/my-tiles-website/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>

   <footer className="text-center py-4 mt-5">
  <h4>ASHOKA TRADING COMPANY</h4>
  <p>Tiles | Marble | Paint</p>
  <p>Quality Products, Trusted Service.</p>
  <hr />
  <p>© 2027 Ashoka Trading Company. All Rights Reserved.</p>
</footer>
<div className="text-center py-2">
  <p>Backend Status: {message}</p>
</div> </BrowserRouter>
  );
}

export default App;