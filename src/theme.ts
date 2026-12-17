import { createTheme } from "@mui/material/styles";

const main = "#FFB7C5";
const dark = "#E891A5";
const light = "#FFF3F6";
const ink = "#3A2E33";
const paper = "#FFFFFF";
const canvas = "#FBF6F7";
const line = "#F0E6E9";
const mute = "#8B7A80";
const blush = "rgba(255, 183, 197, 0.28)";

export const theme = createTheme({
  palette: {
    primary: {
      main,
      dark,
      light,
      contrastText: "#5A3340",
    },
    error: {
      main: "#E25B6E",
    },
    background: {
      default: canvas,
      paper,
    },
    text: {
      primary: ink,
      secondary: mute,
    },
    divider: line,
    action: {
      active: mute,
      hover: "rgba(255, 183, 197, 0.12)",
      selected: blush,
    },
  },
  shape: {
    borderRadius: 14,
  },
  typography: {
    fontFamily: '"Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif',
    h4: {
      fontSize: "1.625rem",
      fontWeight: 800,
      letterSpacing: "-0.045em",
      lineHeight: 1.22,
    },
    h5: {
      fontSize: "1.25rem",
      fontWeight: 800,
      letterSpacing: "-0.04em",
      lineHeight: 1.28,
    },
    h6: {
      fontSize: "1.0625rem",
      fontWeight: 800,
      letterSpacing: "-0.035em",
      lineHeight: 1.32,
    },
    subtitle1: {
      fontSize: "0.975rem",
      fontWeight: 700,
      letterSpacing: "-0.028em",
      lineHeight: 1.35,
    },
    subtitle2: {
      fontSize: "0.875rem",
      fontWeight: 700,
      letterSpacing: "-0.022em",
      lineHeight: 1.4,
    },
    body1: {
      fontSize: "0.9375rem",
      fontWeight: 500,
      lineHeight: 1.55,
      letterSpacing: "-0.015em",
    },
    body2: {
      fontSize: "0.8125rem",
      fontWeight: 500,
      lineHeight: 1.6,
      letterSpacing: "-0.01em",
    },
    caption: {
      fontSize: "0.6875rem",
      fontWeight: 600,
      lineHeight: 1.45,
      letterSpacing: "0.01em",
    },
    overline: {
      fontSize: "0.6875rem",
      fontWeight: 700,
      letterSpacing: "0.04em",
      lineHeight: 1.35,
      textTransform: "none",
      color: dark,
    },
    button: {
      fontWeight: 700,
      letterSpacing: "-0.02em",
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: canvas,
          color: ink,
          fontFamily: '"Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif',
          "@media (min-width: 520px)": {
            backgroundColor: "#F0E4E8",
          },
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
          fontWeight: 700,
          borderRadius: 14,
          letterSpacing: "-0.02em",
          "&.MuiButton-containedPrimary:hover": {
            backgroundColor: dark,
            color: "#FFFFFF",
          },
        },
        contained: {
          minHeight: 44,
          padding: "0 16px",
          fontSize: "0.9375rem",
        },
        outlined: {
          minHeight: 44,
          borderColor: line,
          backgroundColor: paper,
          color: ink,
          "&:hover": {
            borderColor: main,
            backgroundColor: light,
          },
        },
        text: {
          fontWeight: 700,
          minWidth: 0,
          padding: "6px 8px",
          borderRadius: 10,
          color: dark,
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          color: mute,
          "&:hover": {
            backgroundColor: blush,
            color: dark,
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 700,
          borderRadius: 999,
          letterSpacing: "-0.02em",
        },
        filled: ({ ownerState }) =>
          ownerState.color === "default"
            ? { backgroundColor: light, color: dark }
            : {},
        outlined: ({ ownerState }) =>
          ownerState.color === "default"
            ? { borderColor: line, color: mute, backgroundColor: paper }
            : {},
        colorError: {
          backgroundColor: "#FFE8EC",
          color: "#D45063",
        },
      },
    },
    MuiBottomNavigation: {
      styleOverrides: {
        root: {
          backgroundColor: paper,
          borderTop: `1px solid ${line}`,
          height: "calc(62px + env(safe-area-inset-bottom))",
          paddingBottom: "env(safe-area-inset-bottom)",
        },
      },
    },
    MuiBottomNavigationAction: {
      styleOverrides: {
        root: {
          color: "#C4B4B8",
          minWidth: 0,
          paddingTop: 8,
          "&.Mui-selected": {
            color: dark,
          },
        },
        label: {
          fontSize: "0.6875rem",
          fontWeight: 600,
          letterSpacing: "-0.02em",
          "&.Mui-selected": {
            fontSize: "0.6875rem",
            fontWeight: 700,
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: "#FFFCFD",
          borderRadius: 14,
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: line,
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "#E5D0D5",
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: dark,
            borderWidth: 1.5,
          },
        },
        input: {
          paddingTop: 12,
          paddingBottom: 12,
        },
      },
    },
    MuiToolbar: {
      styleOverrides: {
        root: {
          minHeight: 56,
          "@media (min-width: 600px)": {
            minHeight: 56,
            paddingLeft: 16,
            paddingRight: 12,
          },
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          borderRadius: 18,
          border: `1px solid ${line}`,
          boxShadow: "0 14px 36px rgba(90, 51, 64, 0.12)",
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          fontWeight: 600,
          fontSize: "0.9375rem",
          minHeight: 44,
          marginLeft: 6,
          marginRight: 6,
          borderRadius: 12,
          "&.Mui-selected": {
            backgroundColor: blush,
          },
          "&.Mui-selected:hover": {
            backgroundColor: "rgba(255, 183, 197, 0.36)",
          },
        },
      },
    },
    MuiList: {
      styleOverrides: {
        padding: {
          paddingTop: 2,
          paddingBottom: 2,
        },
        root: {
          display: "flex",
          flexDirection: "column",
          gap: 2,
        },
      },
    },
    MuiListItemText: {
      styleOverrides: {
        primary: {
          fontWeight: 700,
          letterSpacing: "-0.02em",
        },
      },
    },
    MuiFab: {
      styleOverrides: {
        primary: {
          color: "#5A3340",
          boxShadow: "0 12px 28px rgba(255, 183, 197, 0.55)",
          "&:hover": {
            backgroundColor: dark,
            color: "#FFFFFF",
          },
        },
      },
    },
    MuiSnackbarContent: {
      styleOverrides: {
        root: {
          backgroundColor: ink,
          borderRadius: 16,
          fontWeight: 600,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
  },
});
