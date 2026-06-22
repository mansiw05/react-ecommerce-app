import { useState } from "react";
import bg from "../../assets/bg0.gif";
import { category } from "../../category";
import Product from "../../component/product/Product";
import { dummydata } from "../../dummydata";

import "./Home.css";
export default function Home() {
  const [cate, setCate] = useState(dummydata);
  function filterProduct(cat) {
    const updateData = dummydata.filter((i) => i.category === cat);
    setCate(updateData);
  }

  return (
    <div className="home">
      <div className="hero-bg">
        <img src={bg} alt="" />
      </div>
      <div className="category-section">
        {category.slice(0, 5).map((item) => (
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

      <h1>Trending Products</h1>
      <div className="product-section">
        {cate.slice(0, 7).map((item) => (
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
