import CampaignIcon from "@mui/icons-material/Campaign";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import MedicationIcon from "@mui/icons-material/Medication";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import SwapHorizIcon from "@mui/icons-material/SwapHoriz";
import { BottomNavigation, BottomNavigationAction } from "@mui/material";
import { useLocation, useNavigate } from "react-router";

const MENUS = [
  { label: "발주관리", path: "/order", Icon: Inventory2Icon },
  { label: "인수인계", path: "/handover", Icon: SwapHorizIcon },
  { label: "품절 약", path: "/soldout", Icon: MedicationIcon },
  { label: "공지사항", path: "/notice", Icon: CampaignIcon },
  { label: "매뉴얼", path: "/manual", Icon: MenuBookIcon },
] as const;

export const MenuBar = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const value = MENUS.some((menu) => menu.path === pathname) ? pathname : "/order";

  return (
    <BottomNavigation
      showLabels
      value={value}
      onChange={(_, nextPath: string) => navigate(nextPath)}
    >
      {MENUS.map(({ label, path, Icon }) => (
        <BottomNavigationAction key={path} label={label} value={path} icon={<Icon />} />
      ))}
    </BottomNavigation>
  );
};
