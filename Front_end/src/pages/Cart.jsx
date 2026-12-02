import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";

const Cart = () => {
  const { products, currency, delivery_fee, cartItems, setCartItem, navigate } =
    useContext(ShopContext);

  const tempData = [];

  for (const items in cartItems) {
    for (const item in cartItems[items]) {
      if (cartItems[items][item] > 0) {
        tempData.push({
          _id: items,
          size: item,
          quantity: cartItems[items][item],
        });
      }
    }
  }

  console.log(tempData);

  // Calculate subtotal
  const getSubtotal = () => {
    let total = 0;

    for (const productId in cartItems) {
      const product = products.find((item) => item._id === productId);

      if (!product) continue;

      for (const size in cartItems[productId]) {
        const quantity = cartItems[productId][size];

        total += product.price * quantity;
      }
    }

    return total;
  };

  // Remove a product and size from cart
  const removeFromCart = (productId, size) => {
    const cartData = structuredClone(cartItems);

    delete cartData[productId][size];

    if (Object.keys(cartData[productId]).length === 0) {
      delete cartData[productId];
    }

    setCartItem(cartData);
  };

  const subtotal = getSubtotal();
  const total = subtotal + (subtotal > 0 ? delivery_fee : 0);

  return (
    <div className="border-t pt-14">
      <div className="text-2xl mb-3">
        <Title text1="My" text2="Cart" />
      </div>

      <div>
        {Object.keys(cartItems).length === 0 ? (
          <p className="text-gray-500 py-10">Cart is empty.</p>
        ) : (
          Object.keys(cartItems).map((productId) => {
            const product = products.find((item) => item._id === productId);

            if (!product) return null;

            return Object.keys(cartItems[productId]).map((size) => {
              const quantity = cartItems[productId][size];

              return (
                <div
                  key={`${productId}-${size}`}
                  className="py-4 text-gray-700 grid grid-cols-[4fr_2fr_1fr] items-center gap-4"
                >
                  {/* Product information */}
                  <div className="flex items-start gap-6">
                    <img
                      className="w-16 sm:w-20"
                      src={product.image[0]}
                      alt={product.name}
                    />

                    <div>
                      <p className="text-xs sm:text-lg font-medium">
                        {product.name}
                      </p>

                      <p className="mt-2">
                        {currency}
                        {product.price}
                      </p>

                      <p className="mt-2 text-sm">Size: {size}</p>
                    </div>
                  </div>

                  {/* Quantity */}
                  <div>
                    <p>Quantity: {quantity}</p>
                  </div>

                  {/* Remove button */}
                  <div>
                    <button
                      onClick={() => removeFromCart(productId, size)}
                      className="text-red-500 text-sm hover:text-red-700"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            });
          })
        )}
      </div>

      {/* Cart total */}
      <div className="flex justify-end my-20">
        <div className="w-full sm:w-[450px]">
          <div className="text-2xl mb-5">
            <Title text1="CART" text2="TOTALS" />
          </div>

          <div className="flex justify-between py-2">
            <p>Subtotal -</p>
            <p>
              {currency}
              {subtotal}
            </p>
          </div>

          {/* <hr /> */}

          <div className="flex justify-between py-2">
            <p>Delivery Fee -</p>
            <p>
              {currency}
              {subtotal > 0 ? delivery_fee : 0}
            </p>
          </div>

          {/* <hr /> */}

          <div className="flex justify-between py-2 font-bold">
            <p>Total -</p>
            <p>
              {currency}
              {total}
            </p>
          </div>
          <button
            onClick={() => navigate("/place-order")}
            className="border-none rounded bg-black text-white py-2 px-2 w-full mt-5 active:bg-gray-600 transition-all duration-200"
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
