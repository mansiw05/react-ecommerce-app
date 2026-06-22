import "./Shop.css";
import { category } from "../../Category";
import Product from "../../component/product/Product";
import { dummydata } from "../../dummydata";
import { useState } from "react";
import { FaShopify } from "react-icons/fa";
export default function Shop() {
  const [cate, setCate] = useState(dummydata);
  function filterProduct(cat) {
    if (cat === "All") {
      setCate(dummydata);
    } else {
      const updateData = dummydata.filter((i) => i.category === cat);
      setCate(updateData);
    }
  }
  return (
    <div className="shop">
      <div className="heading">
        <span>Shop</span>
        <FaShopify />
      </div>
      <div className="category-section">
        {category.map((item) => (
          <div
            className="category-card"
            key={item.id}
            onClick={() => {
              filterProduct(item.name);
            }}
          >
            <img src={item.img} alt="" />
            <span>{item.name}</span>
          </div>
        ))}
      </div>
      <div className="product-section">
        {cate.map((item) => (
          <Product
            key={item.id}
            name={item.name}
            price={item.price}
            img={item.image}
            id={item.id}
          />
        ))}
      </div>
    </div>
  );
}
