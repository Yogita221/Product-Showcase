
// import axios from "axios";
// import React, { createContext, useEffect, useState } from "react";

// export const ProductContext = createContext();

// const Context = ({ children }) => {
//   const [products, setProducts] = useState(
//     JSON.parse(localStorage.getItem("products")) || []
//   );

//   const getProducts = async () => {
//     try {
//       const { data } = await axios.get("https://fakestoreapi.com/products");
//       setProducts(data);
//       localStorage.setItem("products", JSON.stringify(data));
//     } catch (error) {
//       console.error("Error fetching products:", error);
//     }
//   };

//   useEffect(() => {
//     if (!localStorage.getItem("products")) {
//       getProducts();
//     }
//   }, []);

//   return (
//     <ProductContext.Provider value={[products, setProducts]}>
//       {children}
//     </ProductContext.Provider>
//   );
// };

// export default Context;




import axios from "axios";
import React, { createContext, useEffect, useState } from "react";

export const ProductContext = createContext();

const Context = ({ children }) => {
  // Load cached products first
  const [products, setProducts] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("products")) || [];
    } catch (error) {
      console.error("LocalStorage Error:", error);
      return [];
    }
  });

  useEffect(() => {
    const getProducts = async () => {
      try {
        const { data } = await axios.get(
          "https://fakestoreapi.com/products"
        );

        // Check API response
        console.log("API Products:", data);
        console.log("First Product Image:", data[0]?.image);

        // Update products
        setProducts(data);

        // Update LocalStorage
        localStorage.setItem("products", JSON.stringify(data));

      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    // Fetch latest products from API
    getProducts();
  }, []);

  return (
    <ProductContext.Provider value={[products, setProducts]}>
      {children}
    </ProductContext.Provider>
  );
};

export default Context;
