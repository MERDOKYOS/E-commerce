import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ShopContext } from "../context/ShowContext";

function Product() {
  const { productId } = useParams();
  // const { products } = useContext(ShopContext);
  // const [productData, setProductData] = useState(false);
  // const fetchProductData = async () => {};

  // console.log(productId);

  // useEffect(() => {
  //   fetchProductData();
  // }, [productId]);
  return <div></div>;
}

export default Product;
