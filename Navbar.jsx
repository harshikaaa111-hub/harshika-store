import "./Navbar.css";
import { Search, Heart, ShoppingBag, Menu } from "lucide-react";

function Navbar() {
  return (
    <header className="navbar">
      <div className="mobile-menu">
        <Menu size={24} />
      </div>

      <div className="logo">
        Harshika Fashion Store
      </div>

      <nav className="nav-links">
        <li><a href="#">Home</a></li>
  <li><a href="#collections">Collections</a></li>
  <li><a href="#new-arrivals">New Arrivals</a></li>
  <li><a href="#contact">Contact</a></li>
      </nav>

      <div className="nav-icons">
        <Search size={20} />
        <Heart size={20} />
        <ShoppingBag size={20} />
      </div>
    </header>
  );
}

export default Navbar;