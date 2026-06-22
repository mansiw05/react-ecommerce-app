import "./Nav.css";
import { Link } from "react-router-dom";
import { FaShopify } from "react-icons/fa";
import { CiSearch } from "react-icons/ci";
import { FiShoppingCart } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";

export default function Nav() {
  let dispatch = useDispatch();
  let items = useSelector((state) => state);
  console.log(items);
  return (
    <div className="nav">
      <div className="top-nav">
        <Link to="/">
          <div className="logo">
            <span>V-shop</span>
            <FaShopify />
          </div>
        </Link>
        <form className="search-box">
          <input type="search" placeholder="Search Item" />

          <button>
            <CiSearch />
          </button>
        </form>
        <Link to="/cart">
          <div className="cart">
            <FiShoppingCart />
            <span>{items.cart.length}</span>
          </div>
        </Link>
      </div>
      <div className="bottom-nav">
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/shop">Shop</Link>
          </li>
          <li>
            <Link to="/cart">Cart</Link>
          </li>
          <li>
            <Link to="/contact">Contact</Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
