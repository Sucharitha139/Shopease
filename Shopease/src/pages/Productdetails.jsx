import { useParams, useNavigate } from "react-router-dom";
import { Typography, Button } from "@mui/material";

function Productdetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const handleBuyNow = () => {
    navigate("/cart");
  };
  return (
    <>
      <Typography variant="h5">Product Details for ID: {id}</Typography>
      <Button variant="contained" color="primary" onClick={handleBuyNow}>
        Buy Now
      </Button>
    </>
  );
}
export default Productdetails;
