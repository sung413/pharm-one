import { Box } from "@mui/material";
import { Outlet } from "react-router";

export const Body = () => {
  return (
    <Box>
      <Outlet />
    </Box>
  );
};