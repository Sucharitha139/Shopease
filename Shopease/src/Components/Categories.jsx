import { Button, Box } from "@mui/material";

function Categories({ onSelectCategory }) {
  const categoriesList = [
    "Electronics",
    "Fashion",
    "Beauty",
    "Books",
    "Toys & Games",
  ];
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", sm: "row" },
        gap: 2,
        mt: 2,
        flexWrap: "wrap",
      }}
    >
      {categoriesList.map((category) => (
        <Button
          key={category}
          onClick={() => onSelectCategory(category)}
          sx={{
            backgroundColor: "skyblue",
            border: "none",
            color: "white",
            width: { xs: "100%", sm: "auto" },
          }}
        >
          {category}
        </Button>
      ))}
    </Box>
  );
}
export default Categories;
