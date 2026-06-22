import { useSelector } from "react-redux";
import CartCard from "../../component/CartCard/CartCard";
import "./Cart.css";
import ec from "../../assets/emptycart.png";
export default function Cart() {
  let items = useSelector((state) => state);
  let total = items.cart.reduce((a, b) => a + b.price, 0);
  return (
    <div className="cart-page">
      {items.cart.length <= 0 ? (
        <div className="empty-cart">
          <img src={ec} alt="empty-cart" />
          <h2>Empty Cart</h2>
        </div>
      ) : (
        <div className="cartCard-section">
          {items.cart.map((item) => (
            <CartCard
              name={item.name}
              image={item.image}
              price={item.price}
              id={item.id}
            />
          ))}
          <div className="price-section">
            <span>Total Products : {items.cart.length}</span>
            <span>Total Price : {total}</span>
          </div>
        </div>
      )}
    </div>
  );
}
