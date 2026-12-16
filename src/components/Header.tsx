import { useEffect, useState } from "react";
import { AppBar, Avatar, Box, IconButton, Menu, MenuItem, Toolbar, Typography } from "@mui/material";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import { useLocation, useNavigate } from "react-router";
import { BackBar } from "@/components/BackBar";
import { usePageActionAnchor } from "@/components/Body";
import { useAuth } from "@/features/auth/auth";
import { pageTitleFor } from "@/features/guide/menus";
import appIcon from "@/assets/app-icon.svg";

type OrderPeriod = "morning" | "afternoon";

const getOrderPeriod = (date: Date): OrderPeriod =>
  date.getHours() < 12 ? "morning" : "afternoon";

export const Header = () => {
  const { profile, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const setPageAction = usePageActionAnchor();
  const pageTitle = pageTitleFor(pathname);
  const [period, setPeriod] = useState<OrderPeriod>(() => getOrderPeriod(new Date()));
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPeriod(getOrderPeriod(new Date()));
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const closeMenu = () => setAnchor(null);

  return (
    <AppBar
      position="static"
      elevation={0}
      color="inherit"
      sx={{
        bgcolor: "rgba(255,252,253,0.96)",
        color: "text.primary",
        borderBottom: 1,
        borderColor: "divider",
        backdropFilter: "blur(8px)",
      }}
    >
      <Toolbar disableGutters sx={{ minHeight: 56, px: 1.5, gap: 0.5 }}>
        {pageTitle ? (
          <BackBar label={pageTitle} to={pathname === "/staff" ? -1 : "/guide"} />
        ) : (
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.25, minWidth: 0, flex: 1, pl: 0.5 }}>
            <Avatar alt="우리약국" src={appIcon} variant="rounded" sx={{ width: 34, height: 34, borderRadius: "10px" }}>
              약
            </Avatar>
            <Box sx={{ minWidth: 0 }}>
              <Typography sx={{ fontSize: 11, fontWeight: 800, color: "primary.dark", lineHeight: 1.2, letterSpacing: "0.04em" }}>
                우리약국
              </Typography>
              <Typography noWrap sx={{ fontWeight: 800, fontSize: "1rem", letterSpacing: "-0.03em", lineHeight: 1.25 }}>
                {profile?.name ?? "오늘도 편하게"}
              </Typography>
            </Box>
          </Box>
        )}
        {pageTitle ? <Box sx={{ flex: 1 }} /> : null}
        <Box
          ref={setPageAction}
          sx={{
            display: pageTitle ? "flex" : "none",
            alignItems: "center",
            flexShrink: 0,
          }}
        />
        {pageTitle ? null : (
          <Box
            sx={{
              px: 1.25,
              py: 0.5,
              borderRadius: 999,
              bgcolor: period === "morning" ? "#FFF1F4" : "#FFE4EB",
              color: period === "morning" ? "#C4788C" : "#9B5B6A",
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: "-0.02em",
              flexShrink: 0,
            }}
          >
            {period === "morning" ? "오전 발주" : "오후 발주"} 시간대
          </Box>
        )}
        <IconButton
          aria-label="설정"
          aria-haspopup="true"
          aria-controls={anchor ? "account-menu" : undefined}
          aria-expanded={anchor ? "true" : undefined}
          onClick={(event) => setAnchor(event.currentTarget)}
        >
          <SettingsOutlinedIcon />
        </IconButton>
        <Menu
          id="account-menu"
          anchorEl={anchor}
          open={Boolean(anchor)}
          onClose={closeMenu}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          transformOrigin={{ vertical: "top", horizontal: "right" }}
        >
          {profile?.role === "owner" ? (
            <MenuItem
              onClick={() => {
                closeMenu();
                navigate("/staff");
              }}
            >
              직원 관리
            </MenuItem>
          ) : null}
          <MenuItem
            onClick={() => {
              closeMenu();
              logout();
            }}
          >
            로그아웃
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
};
