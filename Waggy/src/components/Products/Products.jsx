import React from "react";
import "./products.scss";
import { useState } from "react";
import { MdOutlineStar } from "react-icons/md";
import products from "../../assets/data";
import BtnAddToCart from "../BtnAddToCart/BtnAddToCart";
import useLocalStorage from "../../hooks/useLocalStorage";
import AddToFav from "../AddToFav/AddToFav";

function Products({ cart, setCart, favourites, setFavourites }) {
  const [activeFilter, setActiveFilter] = useState('all');
	const categories = [
    { id: 'all', label: 'ALL' },
    { id: 'cat', label: 'CAT' },
    { id: 'dog', label: 'DOG' },
    { id: 'bird', label: 'BIRD' },
  ];

  // 3. Упрощаем логику фильтрации
  const filtered = products.filter((product) => {
    if (activeFilter === 'all') return true;
    return product.category === activeFilter;
  });

	const grouped = filtered.reduce((acc, product) => {
    acc[product.category] ??= [];
    acc[product.category].push(product);
    return acc;
  }, {});

  return (
    <section className="products">
      <div className="products__top">
        <h1 className="products__top-title">Products</h1>
        <div className="products__top-filter">
          {categories.map((cat) => (
            <span
              key={cat.id}
              className={`filter-item ${activeFilter === cat.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(cat.id)}
            >
              {cat.label}
            </span>
          ))}
        </div>
        <button className="products__top-btn">SHOP ALL</button>
      </div>
      <div className="products__catalog">
        {Object.entries(grouped).map(([category, products]) => {
          return (
            products.map((product, index) => {
              return (
                <div className="products__catalog-card" key={index}>
                  <img src={product.img} alt="" className="card-img" />
                  <div className="card-info">
                    <h3 className="card-title">{product.title}</h3>
                    <div className="card-rating">
                      <MdOutlineStar style={{ color: '#DEAD6F' }}/> <p>{product.rating}</p>
                    </div>
                    <p className="card-price">${product.price}</p>
                    <div className="card-btns">
                      <BtnAddToCart product={product} setCart={setCart} cart={cart}/>
                     <AddToFav product={product} setFavourites={setFavourites} favourites={favourites}/>
                    </div>
                  </div>
                </div>
              );
            })
          )
        })}
      </div>
    </section>
  );
}

export default Products;
