import { Stack } from "@mui/material";
import { Outlet } from "react-router";

export const Body = () => {
  return (
    <Stack 
      spacing={1}
      sx={{
        flex: 1,
        minHeight: 0,
        overflow: "auto",
        p: 2,
        backgroundColor: "background.default",
      }}
    >
      <Outlet />
    </Stack>
  )
}