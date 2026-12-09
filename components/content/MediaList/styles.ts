import { SxProps, Theme } from "@mui/material";

export const toggleButtonSize = (isMobile: boolean) => (isMobile ? 40 : 56);

export const controlsStackSX: SxProps<Theme> = (theme) => ({
  justifyContent: "space-between",
  bgcolor: theme.palette.background.paper,
  border: `1px solid ${theme.palette.divider}`,
  borderBottomLeftRadius: "10px",
  borderBottomRightRadius: "10px",
  p: 2,
});

export const chipsStackSX: SxProps = { alignItems: "center" };

export const chipsSX: SxProps = { px: 1, py: 1.5 };

export const layoutButtonsStackSX = (isMobile: boolean): SxProps | undefined =>
  isMobile ? { justifyContent: "space-between" } : undefined;

export const sortLabelSX: SxProps = {
  minWidth: { xs: 0, sm: 220 },
  flex: { xs: 1, sm: "none" },
};

export const toggleGroupSX: SxProps = { flexShrink: 0 };

export const toggleButtonSX = (isMobile: boolean): SxProps => ({
  size: toggleButtonSize(isMobile),
});

export const gridStackSX: SxProps = {
  flexWrap: "wrap",
  justifyContent: "center",
};
