import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import SiteNav from "../components/SiteNav";
import "./home.css";
import logo from "../logo.svg";

const FEATURE_ITEMS = [
  {
    title: "IoT Connectivity",
    body:
      "Our sensors connect via Wi-Fi to transmit real-time soil and weather data directly to your dashboard.",
  },
  {
    title: "Soil Moisture Monitoring",
    body:
      "Monitor your soil's health and receive instant alerts when your plots need watering.",
  },
  {
    title: "Automated Irrigation",
    body:
      "Smart pumps automatically water crops based on live sensor readings, saving water and time.",
  },
  {
    title: "Data Visualization",
    body:
      "View detailed analytics on soil conditions, water usage, and farm productivity trends.",
  },
  {
    title: "Weather & Forecast Insights",
    body:
      "Combine live sensor data with local weather forecasts to plan irrigation and protect crops proactively.",
  },
];

export default function Home() {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.slice(1);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [location]);

  return (
    <div className="home">
      <SiteNav />

      <section className="home-hero" aria-label="Hero">
        <h1 className="home-hero__title">SMARTAGRI FARM</h1>
        <p className="home-hero__subtitle">
          Empowering farmers through smart, automated and sustainable agriculture
        </p>
        <div className="home-hero__actions">
          <Link to="/register" className="home-hero__btn">
            Register
          </Link>
          <Link to="/login" className="home-hero__btn">
            Login
          </Link>
        </div>
      </section>

      <section className="home-welcome" id="about">
        <div className="home-welcome__inner">
          <div className="home-welcome__brand">
            <div className="home-welcome__logo-wrap">
              <img src={logo} alt="" className="home-welcome__logo" />
            </div>
            <span className="home-welcome__brand-name">SMARTAGRI FARM</span>
          </div>
          <div className="home-welcome__text">
            <h2 className="home-section-title">Welcome to SMARTAGRI FARM</h2>
            <p className="home-body-text">
              Our system helps farmers monitor soil moisture, automate irrigation,
              and ensure optimal crop growth. Through easy-to-use dashboards, even
              those new to technology can track their farm in real time.
            </p>
          </div>
        </div>
      </section>

      <section className="home-features" id="features" aria-labelledby="features-heading">
        <div className="home-features__banner">
          <h2 className="home-features__banner-title" id="features-heading">
            Our Smart Farming Feature
          </h2>
          <p className="home-features__banner-text">
            Discover how SmartAgri Farm helps save time, resources and effort.
          </p>
        </div>

        <div className="home-features__content">
          <h3 className="home-features__heading">Key Features</h3>
          <div className="home-features__grid">
            {FEATURE_ITEMS.map((item) => (
              <article key={item.title} className="home-feature-card">
                <h4 className="home-feature-card__title">{item.title}</h4>
                <p className="home-feature-card__text">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-contacts" id="contacts" aria-label="Contacts">
        <h3 className="home-contacts__title">Contacts</h3>
        <p className="home-contacts__text">
          Questions or partnerships? Reach us through your local agricultural office
          or use the dashboard after you register.
        </p>
      </section>
    </div>
  );
}
