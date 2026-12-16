import { useEffect, useState } from "react";
import { AppBar, Avatar, Box, IconButton, Menu, MenuItem, Toolbar, Typography } from "@mui/material";
import SettingsIcon from '@mui/icons-material/Settings';
import { useNavigate } from "react-router";
import { OrderPeriodIcon } from "@/components/icons/OrderPeriodIcon";
import { useAuth } from "@/features/auth/auth";
import appIcon from "@/assets/app-icon.svg";

type OrderPeriod = "morning" | "afternoon";

const getOrderPeriod = (date: Date): OrderPeriod =>
  date.getHours() < 12 ? "morning" : "afternoon";

export const Header = () => {
  const { profile, logout } = useAuth();
  const navigate = useNavigate();
  const [period, setPeriod] = useState<OrderPeriod>(() => getOrderPeriod(new Date()));
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      const date = new Date();
      setPeriod(getOrderPeriod(date));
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
        bgcolor: "background.paper",
        color: "text.primary",
        borderBottom: 1,
        borderColor: "divider",
      }}
    >
      <Toolbar>
        <Avatar alt="우리약국" src={appIcon}>
          우리약국
        </Avatar>
        {profile ? (
          <Typography noWrap sx={{ ml: 1.5, maxWidth: 180, fontWeight: 700, fontSize: "0.95rem" }}>
            {profile.name}
          </Typography>
        ) : null}
        <Box sx={{ flexGrow: 1 }} />
        <OrderPeriodIcon 
          period={period} 
          sx={{ mt: 1 }}
        />
        <IconButton
          size="large"
          edge="end"
          aria-label="설정"
          aria-haspopup="true"
          aria-controls={anchor ? "account-menu" : undefined}
          aria-expanded={anchor ? "true" : undefined}
          onClick={(event) => setAnchor(event.currentTarget)}
          sx={{ color: "text.secondary" }}
        >
          <SettingsIcon />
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