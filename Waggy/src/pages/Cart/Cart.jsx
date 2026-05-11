import "./cart.scss";
import EmptyCart from "../../components/EmptyCart/EmptyCart";
import { MdOutlineStar } from "react-icons/md";
import { useEffect, useState } from "react";
import CartCount from "../../components/CartCount/CartCount";
import AddToFav from "../../components/AddToFav/AddToFav";
import { Link } from "react-router-dom";

function Cart({ cart, setCart, favourites, setFavourites }) {
  const [cartCheck, setCartCheck] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);

  const selectedCount = cart
    .filter((item) => cartCheck.includes(item.id))
    .reduce((acc, item) => acc + (item.count || 1), 0);

  const handleCheckboxChange = (itemId) => {
    setCartCheck((prev) =>
      prev.includes(itemId)
        ? prev.filter((id) => id !== itemId)
        : [...prev, itemId]
    );
  };

  useEffect(() => {
    let sum = 0;
    cart.forEach((cartItem) => {
      if (cartCheck.includes(cartItem.id)) {
        sum += Number(cartItem.price) * (cartItem.count || 1);
      }
    });
    setTotalPrice(sum);
  }, [cart, cartCheck]);
	
  const deleteSelected = () => {
    setCart((prevCart) =>
      prevCart.filter((item) => !cartCheck.includes(item.id))
    );
    setCartCheck([]);
  };

  const deleteAll = () => {
    setCart([]);
    setCartCheck([]);
  };

  return (
    <div className="cart">
      <div className="cart__header">
        <h1 className="cart__header-title">Cart</h1>
        <div className="cart__header-delete">
          <button
            className="cart__header-delete-selected"
            onClick={deleteSelected}
          >
            delete selected ones
          </button>
          <button className="cart__header-delete-all" onClick={deleteAll}>
            delete all products
          </button>
        </div>
      </div>

      <div className="cart__products">
        {cart.length > 0 ? (
          cart.map((cartItem) => (
            <div className="cart__card" key={cartItem.id}>
              {/* ВАЖНО: Добавлена обертка img-wrapper */}
              <div className="img-wrapper">
                <input
                  type="checkbox"
                  onChange={() => handleCheckboxChange(cartItem.id)}
                  checked={cartCheck.includes(cartItem.id)}
                />
                <img
                  src={cartItem.img}
                  alt={cartItem.title}
                  className="card-img"
                />
              </div>

              <div className="card-info">
                <h3 className="card-title">{cartItem.title}</h3>
                <div className="card-rating">
                  <MdOutlineStar style={{ color: "#DEAD6F" }} />
                  <p>{cartItem.rating}</p>
                </div>
                <p className="card-price">${cartItem.price * cartItem.count}</p>
                <div className="card-actions">
                  <CartCount
                    cartID={cartItem.id}
                    setCart={setCart}
                    cart={cart}
                    cartCount={cartItem.count}
                  />
                  <AddToFav
                    product={cartItem}
                    setFavourites={setFavourites}
                    favourites={favourites}
                  />
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="cart__empty-container">
            <EmptyCart />
          </div>
        )}
      </div>

      <div className="cart__total">
        <div className="total__wrapper">
          <span className="wrapper-label">Total: </span>
          <span className="wrapper-count">{selectedCount} products </span>
          <span className="wrapper-currency">${totalPrice}</span>
        </div>
        <Link to="#" className="total-button">
          To pay
        </Link>
      </div>
    </div>
  );
}

export default Cart;
