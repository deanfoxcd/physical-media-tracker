import { SxProps } from "@mui/material";

export const loadingStackSX: SxProps = () => ({ alignItems: "center", mt: 10 });

export const contentStackSX: SxProps = { px: 2 };

export const searchRowSX: SxProps = {
  flexDirection: { xs: "column", sm: "row" },
  gap: 1,
  pt: 2,
  alignItems: "stretch",
};

export const searchFieldSX: SxProps = { flex: 1 };

export const searchButtonSX: SxProps = { flexShrink: 0 };
