import React, { useContext } from "react";
import Title from "../components/Title";
import { ShopContext } from "../context/ShopContext";

function PlaceOrder() {
  const { currency, subtotal, delivery_fee, total } = useContext(ShopContext);

  return (
    <div className="flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh] border-t">
      {/* left side */}
      <div className="flex flex-col gap-4 w:full sm:max-w-[480vh]">
        <div className="text-xl sm:text-2xl my-3">
          <Title text1={"Delivery"} text2={"Information"}></Title>
        </div>
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="First Name"
            className="border border-gray-300 rounded py-2 px-4 w-full"
          />
          <input
            type="text"
            placeholder="Last Name"
            className="border border-gray-300 rounded py-2 px-4 w-full"
          />
        </div>
        <input
          type="email"
          placeholder="Email Address"
          className="border border-gray-300 rounded py-2 px-4 w-full"
        />{" "}
        <input
          type="text"
          placeholder="Street"
          className="border border-gray-300 rounded py-2 px-4 w-full"
        />
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="City"
            className="border border-gray-300 rounded py-2 px-4 w-full"
          />
          <input
            type="text"
            placeholder="State"
            className="border border-gray-300 rounded py-2 px-4 w-full"
          />
        </div>
        <div className="flex gap-3">
          <input
            type="number"
            placeholder="Zipcode"
            className="border border-gray-300 rounded py-2 px-4 w-full"
          />
          <input
            type="text"
            placeholder="Country"
            className="border border-gray-300 rounded py-2 px-4 w-full"
          />
        </div>
        <input
          type="number"
          placeholder="Phone Number"
          className="border border-gray-300 rounded py-2 px-4 w-full"
        />
      </div>

      {/* right side */}
      <div className="mt-8 ml-15">
        <div classname="mt-8 min-w-80">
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
          </div>
        </div>
      </div>
    </div>
  );
}

export default PlaceOrder;
