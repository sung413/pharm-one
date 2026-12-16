import HandshakeIcon from "@mui/icons-material/Handshake";
import HomeIcon from "@mui/icons-material/Home";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { BottomNavigation, BottomNavigationAction } from "@mui/material";
import SvgIcon, { type SvgIconProps } from "@mui/material/SvgIcon";
import type { ElementType } from "react";
import { useLocation, useNavigate } from "react-router";
import { MORE_PATHS } from "@/features/guide/menus";

const MoreIcon = (props: SvgIconProps) => (
  <SvgIcon {...props}>
    <path d="M12 2.2a9.8 9.8 0 1 0 0 19.6 9.8 9.8 0 0 0 0-19.6m0 2a7.8 7.8 0 1 1 0 15.6 7.8 7.8 0 0 1 0-15.6" />
    <circle cx="8" cy="12" r="1.35" />
    <circle cx="12" cy="12" r="1.35" />
    <circle cx="16" cy="12" r="1.35" />
  </SvgIcon>
);

const MENUS: {
  label: string;
  path: string;
  Icon: ElementType;
}[] = [
  { label: "홈", path: "/", Icon: HomeIcon },
  { label: "발주관리", path: "/order", Icon: ShoppingCartIcon },
  { label: "인수인계", path: "/handover", Icon: HandshakeIcon },
  { label: "더보기", path: "/guide", Icon: MoreIcon },
];

export const MenuBar = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const value = MORE_PATHS.includes(pathname)
    ? "/guide"
    : MENUS.some((menu) => menu.path === pathname)
      ? pathname
      : "/";

  return (
    <BottomNavigation
      showLabels
      value={value}
      onChange={(_, nextPath: string) => navigate(nextPath)}
      sx={{
        "& .MuiBottomNavigationAction-root": { minWidth: 0 },
      }}
    >
      {MENUS.map(({ label, path, Icon }) => (
        <BottomNavigationAction
          key={path}
          label={label}
          value={path}
          icon={<Icon />}
        />
      ))}
    </BottomNavigation>
  );
};
