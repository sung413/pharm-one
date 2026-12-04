import { Box } from "@mui/material";
import { Body } from "@/components/Body";
import { Header } from "@/components/Header";
import { MenuBar } from "@/components/MenuBar";

export const DefaultLayout = () => {
  return (
    <Box
      sx={{
        flex: 1,
        minHeight: 0,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Header />
      <Body />
      <MenuBar />
    </Box>
  );
}