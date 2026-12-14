import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/components/MainContent.css';

const MainContent = () => {
  return (
    <div className="main-content">
      {/* Hero Section for Living */}
      <div className="hero-section">
        <img
          src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=2000&q=75"
          alt="Living Room"
          className="hero-image"
        />
        <div className="hero-overlay">
          <p className="hero-subtitle">COZYLUXE QUALITY WOOD</p>
          <h1 className="hero-title">STYLE FOR THE SEASON</h1>
          <Link to="/living" className="hero-button">
            SHOP LIVING
          </Link>
        </div>
      </div>

      {/* Hero Section for Dining */}
      <div className="hero-section">
        <img
          src="https://www.robeys.co.uk/wp-content/uploads/2022/09/la-rochere.jpg"
          alt="Dining Room"
          className="hero-image"
        />
        <div className="hero-overlay">
          <p className="hero-subtitle">ELEVATE YOUR DINING</p>
          <h1 className="hero-title">DINING IN STYLE</h1>
          <Link to="/dining" className="hero-button">
            SHOP DINING
          </Link>
        </div>
      </div>

      {/* Hero Section for Bedroom */}
      <div className="hero-section">
        <img
          src="https://www.decorilla.com/online-decorating/wp-content/uploads/2023/06/Bedroom-interior-design-ideas-for-relaxation.jpg"
          alt="Bedroom"
          className="hero-image"
        />
        <div className="hero-overlay">
          <p className="hero-subtitle">REST IN LUXURY</p>
          <h1 className="hero-title">YOUR DREAM BEDROOM</h1>
          <Link to="/bedroom" className="hero-button">
            SHOP BEDROOM
          </Link>
        </div>
      </div>

      {/* Hero Section for Outdoor */}
      <div className="hero-section">
        <img
          src="https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=2000&q=75"
          alt="Lighting Space"
          className="hero-image"
        />
        <div className="hero-overlay">
          <p className="hero-subtitle">ENJOY THE LIGHTING</p>
          <h1 className="hero-title">GOOD LIGHTING, GREAT DESIGN</h1>
          <Link to="/lighting" className="hero-button">
            SHOP LIGHTING
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MainContent;
