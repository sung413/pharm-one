import { createTheme } from "@mui/material/styles";

const green = "#146B58";
const ink = "#1C2C27";
const paper = "#FFFcf8";
const canvas = "#F3F0E8";

export const theme = createTheme({
  palette: {
    primary: {
      main: green,
      dark: "#0E5344",
      light: "#E7F3EF",
      contrastText: "#FFFFFF",
    },
    error: {
      main: "#C45C4A",
    },
    background: {
      default: canvas,
      paper,
    },
    text: {
      primary: ink,
      secondary: "#5E6F68",
    },
    divider: "#E3E6E1",
    action: {
      active: green,
      hover: "rgba(20, 107, 88, 0.06)",
      selected: "rgba(20, 107, 88, 0.12)",
    },
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily: '"Pretendard", system-ui, sans-serif',
    button: {
      fontWeight: 600,
      letterSpacing: "-0.01em",
    },
    body1: {
      fontSize: "0.95rem",
      lineHeight: 1.55,
    },
    body2: {
      fontSize: "0.875rem",
      lineHeight: 1.5,
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: canvas,
          color: ink,
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 600,
          borderRadius: 10,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 600,
        },
        filled: ({ ownerState }) =>
          ownerState.color === "default"
            ? { backgroundColor: "#E7F3EF", color: green }
            : {},
        outlined: ({ ownerState }) =>
          ownerState.color === "default"
            ? { borderColor: "#C9DDD6", color: ink }
            : {},
      },
    },
    MuiBottomNavigation: {
      styleOverrides: {
        root: {
          backgroundColor: paper,
          borderTop: "1px solid #E3E6E1",
          height: 68,
        },
      },
    },
    MuiBottomNavigationAction: {
      styleOverrides: {
        root: {
          color: "#7D8C85",
          minWidth: 0,
          "&.Mui-selected": {
            color: green,
          },
        },
        label: {
          fontSize: "0.72rem",
          fontWeight: 500,
          "&.Mui-selected": {
            fontSize: "0.72rem",
            fontWeight: 700,
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: "#FFFFFF",
        },
      },
    },
  },
});
