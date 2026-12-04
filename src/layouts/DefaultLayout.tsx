import { Box } from "@mui/material";
import { Body } from "../components/Body";
import { Header } from "../components/Header";
import { MenuBar } from "../components/MenuBar";

export const DefaultLayout = () => {
  return (
    <Box>
      <Header />
      <Body />
      <MenuBar />
    </Box>
  );
}