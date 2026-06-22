import image1 from "../../assets/image1.jpg";
import { AddItem } from "../../redux/cartSlice";
import "./Product.css";
import { useDispatch } from "react-redux";
export default function Product({ name, price, img, id }) {
  let dispatch = useDispatch();
  return (
    <div className="product-card">
      <img src={img} alt="" />
      <div className="product-details">
        <p className="name">{name}</p>
        <p className="price">Rs {price} /-</p>
        <button
          onClick={() => {
            dispatch(AddItem({ name: name, image: img, price: price, id: id }));
            alert("Prodct Added Successfully");
          }}
        >
          Add +
        </button>
      </div>
    </div>
  );
}
