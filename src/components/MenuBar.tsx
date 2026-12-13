import HandshakeIcon from "@mui/icons-material/Handshake";
import HomeIcon from "@mui/icons-material/Home";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { BottomNavigation, BottomNavigationAction } from "@mui/material";
import SvgIcon, { type SvgIconProps } from "@mui/material/SvgIcon";
import type { ElementType } from "react";
import { useLocation, useNavigate } from "react-router";
import { MORE_PATHS } from "@/features/guide/menus";

const SoldoutIcon = (props: SvgIconProps) => (
  <SvgIcon {...props}>
    <path
      fillRule="evenodd"
      d="M6 3h12v2H6zm11 3H7c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2m-1 9h-2.5v2.5h-3V15H8v-3h2.5V9.5h3V12H16zM3.4 4.8 4.8 3.4 20.6 19.2 19.2 20.6z"
    />
  </SvgIcon>
);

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
  fontSize: number;
}[] = [
  { label: "홈", path: "/", Icon: HomeIcon, fontSize: 34 },
  { label: "발주관리", path: "/order", Icon: ShoppingCartIcon, fontSize: 38 },
  { label: "인수인계", path: "/handover", Icon: HandshakeIcon, fontSize: 36 },
  { label: "품절 약", path: "/soldout", Icon: SoldoutIcon, fontSize: 40 },
  { label: "더보기", path: "/guide", Icon: MoreIcon, fontSize: 34 },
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
      value={value}
      onChange={(_, nextPath: string) => navigate(nextPath)}
    >
      {MENUS.map(({ label, path, Icon, fontSize }) => (
        <BottomNavigationAction
          key={path}
          aria-label={label}
          value={path}
          icon={<Icon sx={{ fontSize }} />}
        />
      ))}
    </BottomNavigation>
  );
};
