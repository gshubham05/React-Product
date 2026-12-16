
import React from "react";
import "./AboutUs.css";

function AboutUs() {
  return (
    <div className="ga-about">

    
      <section className="ga-about-hero">
        <div className="ga-about-hero-content">
          <span className="ga-about-tag">WHO WE ARE</span>

          <h1>
            More Than Shopping.
            <span> It's Your Style.</span>
          </h1>

          <p>
            Welcome to GreenAuth, your destination for discovering
            products that match your lifestyle. We believe shopping
            should be simple, enjoyable and accessible to everyone.
          </p>

          <a href="#our-story" className="ga-about-btn">
            Discover Our Story →
          </a>
        </div>

        <div className="ga-about-hero-image">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000"
            alt="Modern fashion store"
          />
        </div>
      </section>

      {/* Our Story */}
      <section className="ga-about-story" id="our-story">
        <div className="ga-about-story-image">
          <img
            src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1000"
            alt="Shopping experience"
          />
        </div>

        <div className="ga-about-story-content">
          <span className="ga-about-tag">OUR STORY</span>

          <h2>Built Around Your Lifestyle.</h2>

          <p>
            GreenAuth is an online shopping destination created
            to bring style, quality and convenience together.
          </p>

          <p>
            Our goal is to make discovering and shopping for
            products a smooth and enjoyable experience.
            From browsing collections to finding your next
            favourite product, we put customers first.
          </p>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="ga-about-values">
        <div className="ga-about-value-card">
          <div className="ga-about-icon">✦</div>
          <h3>Our Mission</h3>
          <p>
            To make online shopping convenient, accessible
            and enjoyable through a customer-focused experience.
          </p>
        </div>

        <div className="ga-about-value-card">
          <div className="ga-about-icon">◎</div>
          <h3>Our Vision</h3>
          <p>
            To create a shopping destination people trust
            for discovering products that fit their lifestyle.
          </p>
        </div>

        <div className="ga-about-value-card">
          <div className="ga-about-icon">♡</div>
          <h3>Our Promise</h3>
          <p>
            To keep improving the shopping experience with
            simplicity, convenience and customer care.
          </p>
        </div>
      </section>

      {/* Closing Section */}
      <section className="ga-about-cta">
        <span className="ga-about-tag">GREENAUTH EXPERIENCE</span>
        <h2>Find What Defines Your Style.</h2>
        <p>
          Explore our collection and discover something
          you'll love.
        </p>

        <a href="/products" className="ga-about-btn">
          Explore Products →
        </a>
      </section>

    </div>
  );
}

export default AboutUs;
