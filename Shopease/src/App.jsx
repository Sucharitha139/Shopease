import { Box, Typography } from "@mui/material";
import Header from "./Components/Header";
import Categories from "./Components/Categories";
import { useState } from "react";
import ProductList from "./Components/ProductList";

function App() {
  const [category, setCategory] = useState(""); // State to hold the selected category
  const handleCategorySelect = (category) => {
    setCategory(category);
  };
  return (
    <>
      <Header />
      <Box sx={{ mx: 2 }}>
        <Box sx={{ textAlign: "left", mt: 2, ml: 2 }}>
          <Typography variant="h6">Shop By Category</Typography>

          <Categories onSelectCategory={handleCategorySelect} />

          <Typography sx={{ mt: 3 }}>Selected Category: {category}</Typography>
          <ProductList selectedCategory={category} />
        </Box>
      </Box>
    </>
  );
}

export default App;
