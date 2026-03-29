import React from "react";
import { Link } from "react-router-dom";
import "./site-nav.css";

export default function SiteNav() {
  return (
    <header className="site-nav">
      <Link to="/" className="site-nav__brand">
        SMART AGRI FARM
      </Link>
      <nav className="site-nav__links" aria-label="Main">
        <Link to="/">Home</Link>
        <Link to="/#about">About</Link>
        <Link to="/dashboard">Profile</Link>
        <Link to="/#features">Features</Link>
        <Link to="/#contacts">Contacts</Link>
        <Link to="/register">Register</Link>
        <Link to="/login">Login</Link>
      </nav>
    </header>
  );
}
