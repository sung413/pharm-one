import { createTheme } from "@mui/material/styles";

const main = "#F472B6";
const ink = "#191F28";
const paper = "#FFFFFF";
const canvas = "#F4F5F7";
const line = "#EEF0F3";
const mute = "#6B7684";

export const theme = createTheme({
  palette: {
    primary: {
      main,
      dark: "#DB2777",
      light: "#FFF0F6",
      contrastText: "#FFFFFF",
    },
    error: {
      main: "#E11D48",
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
      hover: "rgba(25, 31, 40, 0.04)",
      selected: "rgba(244, 114, 182, 0.14)",
    },
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily: '"Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif',
    button: {
      fontWeight: 700,
      letterSpacing: "-0.02em",
    },
    body1: {
      fontSize: "0.9375rem",
      lineHeight: 1.5,
      letterSpacing: "-0.02em",
    },
    body2: {
      fontSize: "0.8125rem",
      lineHeight: 1.5,
      letterSpacing: "-0.01em",
    },
    caption: {
      fontSize: "0.75rem",
      lineHeight: 1.4,
      letterSpacing: "-0.01em",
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
            backgroundColor: "#E6E9ED",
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
          borderRadius: 12,
          letterSpacing: "-0.02em",
          "&.MuiButton-containedPrimary:hover": {
            backgroundColor: "#E85AA3",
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
        },
        text: {
          fontWeight: 700,
          minWidth: 0,
          padding: "6px 8px",
          borderRadius: 8,
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          color: mute,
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
            ? { backgroundColor: "#FFF0F6", color: "#DB2777" }
            : {},
        outlined: ({ ownerState }) =>
          ownerState.color === "default"
            ? { borderColor: line, color: mute, backgroundColor: paper }
            : {},
        colorError: {
          backgroundColor: "#FFF1F2",
          color: "#E11D48",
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
          color: "#B0B8C1",
          minWidth: 0,
          paddingTop: 8,
          "&.Mui-selected": {
            color: main,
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
          backgroundColor: paper,
          borderRadius: 12,
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: line,
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "#D1D6DB",
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: main,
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
          borderRadius: 16,
          border: `1px solid ${line}`,
          boxShadow: "0 12px 40px rgba(25, 31, 40, 0.12)",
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
          borderRadius: 10,
        },
      },
    },
    MuiList: {
      styleOverrides: {
        padding: {
          paddingTop: 6,
          paddingBottom: 6,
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
          boxShadow: "0 10px 24px rgba(244, 114, 182, 0.38)",
        },
      },
    },
    MuiSnackbarContent: {
      styleOverrides: {
        root: {
          backgroundColor: ink,
          borderRadius: 14,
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
