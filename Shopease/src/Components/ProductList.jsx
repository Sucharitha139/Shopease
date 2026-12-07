import { Typography } from "@mui/material";
import { useState } from "react";
const productListData = [
  { name: "iPhone", category: "Electronics" },
  { name: "Samsung", category: "Electronics" },
  { name: "Dell", category: "Electronics" },
  { name: "Tshirt", category: "Fashion" },
  { name: "Jeans", category: "Fashion" },
  { name: "Lipstick", category: "Beauty" },
  { name: "Facewash", category: "Beauty" },
  { name: "Novel", category: "Books" },
  { name: "Textbook", category: "Books" },
  { name: "Doll", category: "Toys & Games" },
  { name: "Puzzle", category: "Toys & Games" },
];

function ProductList({ selectedCategory }) {
  const [searchProduct, setsearchProduct] = useState(""); // State to hold the search query
  const filteredProducts = productListData.filter(
    (product) =>
      product.category === selectedCategory &&
      product.name.toLowerCase().includes(searchProduct.toLowerCase()),
  );

  return (
    <>
      <input
        type="text"
        placeholder="Search products..."
        value={searchProduct}
        onChange={(e) => setsearchProduct(e.target.value)}
      />
      {!selectedCategory ? (
        <Typography>Select a category to view products</Typography>
      ) : filteredProducts.length === 0 ? (
        <Typography>No products found</Typography>
      ) : (
        filteredProducts.map((product) => (
          <div key={product.name}>
            <h3>{product.name}</h3>
          </div>
        ))
      )}
    </>
  );
}

export default ProductList;
