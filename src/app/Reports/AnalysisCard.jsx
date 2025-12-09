import { Box, Card, CardContent, Typography } from "@mui/material";

const AnalysisCard = ({ title, value, trend, data, borderBottomColor,imagePath }) => {
  return (
    <Card
      sx={{
        // borderBottom: `5px solid ${borderBottomColor}`,
        borderRadius: "12px",
        boxShadow: 3,
        height: "100%",
      }}
    >
      <CardContent>
       
          <Typography sx={{fontWeight:'bold',fontSize:'18px'}}>{title}</Typography>
          <Box sx={{display:'flex',justifyContent:'space-between',marginTop:'10px'}}>
          <Typography variant="h4" sx={{ fontWeight: "bold" }}>
          {value}
        </Typography>
          <img
            src={imagePath}
            alt="open tickets"
            style={{ width: "60px", height: "50px" }}
          />
        </Box>
       
        {/* Add sparkline/trend display here if needed */}
      </CardContent>
    </Card>
  );
};

export default AnalysisCard;
