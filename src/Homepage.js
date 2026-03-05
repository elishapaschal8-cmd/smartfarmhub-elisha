import React from 'react';
import { Link } from 'react-router-dom';

function Homepage() {
  return (
    <div>
      <div className="hero">
        <h1>SmartFarm Hub & EISHA</h1>
        <p>Innovating Aquaculture & Farming Across Africa 🌍</p>
        <p>Empowering farmers and fish growers with digital tools and knowledge.</p>
      </div>

      <div style={{ textAlign: 'center', marginTop: '30px' }}>
        <Link to="/solutions">
          <button className="explore">Explore Solutions</button>
        </Link>
        <Link to="/contact">
          <button className="contact">Contact Us</button>
        </Link>
      </div>
    </div>
  );
}

export default Homepage;
