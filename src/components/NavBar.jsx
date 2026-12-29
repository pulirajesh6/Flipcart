
import SearchBar from "./SearchBar";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        Flipcart
      </div>
      <SearchBar />

      <div className="nav-links">
        <button>Login</button>
        <button>Become a Seller</button>
        <button>Wishlist</button>
        <button>Cart</button>
      </div>

    </nav>
  );
}

export default Navbar;
