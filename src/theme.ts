import { createTheme } from "@mui/material/styles";

const main = "#F472B6";
const ink = "#2A1C22";
const paper = "#FFF8FB";
const canvas = "#F8F0F4";
const line = "#F0E0E7";

export const theme = createTheme({
  palette: {
    primary: {
      main,
      dark: "#BE598E",
      light: "#FDE7F3",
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
      secondary: "#8A6676",
    },
    divider: line,
    action: {
      active: main,
      hover: "rgba(244, 114, 182, 0.08)",
      selected: "rgba(244, 114, 182, 0.16)",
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
            ? { backgroundColor: "#FDE7F3", color: main }
            : {},
        outlined: ({ ownerState }) =>
          ownerState.color === "default"
            ? { borderColor: "#F3C6DC", color: ink }
            : {},
      },
    },
    MuiBottomNavigation: {
      styleOverrides: {
        root: {
          backgroundColor: paper,
          borderTop: `1px solid ${line}`,
          height: 68,
        },
      },
    },
    MuiBottomNavigationAction: {
      styleOverrides: {
        root: {
          color: "#B0899C",
          minWidth: 0,
          "&.Mui-selected": {
            color: main,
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
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: line,
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "#E4C6D4",
          },
        },
      },
    },
  },
});
