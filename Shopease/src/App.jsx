import { Box, Typography } from "@mui/material";
import Header from "./Components/Header";
import Categories from "./Components/Categories";
import { useEffect, useState } from "react";
import ProductList from "./Components/ProductList";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Cart from "./pages/Cart";
import Products from "./pages/Products";
import Home from "./pages/Home";
import Productdetails from "./pages/Productdetails";

function App() {
  const [category, setCategory] = useState(""); // State to hold the selected category
  const handleCategorySelect = (category) => {
    setCategory(category);
  };
  useEffect(() => {
    document.title = category ? `${category} | ShopEase` : "ShopEase";
  }, [category]);
  return (
    <>
      <BrowserRouter>
        <Header />
        <Box sx={{ mx: 2 }}>
          <Routes>
            <Route path="/cart" element={<Cart />} />
            <Route path="/products" element={<Products />} />
            <Route path="/" element={<Home />} />
            <Route path="/products/:id" element={<Productdetails />} />
          </Routes>
          {/* <Box sx={{ textAlign: "left", mt: 2, ml: 2 }}>
            <Typography variant="h6">Shop By Category</Typography>

            <Categories onSelectCategory={handleCategorySelect} />

            <Typography sx={{ mt: 3 }}>
              Selected Category: {category}
            </Typography>
            <ProductList selectedCategory={category} />
          </Box> */}
        </Box>
      </BrowserRouter>
    </>
  );
}

export default App;
