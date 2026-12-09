"use client";

import { useState } from "react";
import { IconButton, InputAdornment, TextField } from "@mui/material";
import { Clear, Search } from "@mui/icons-material";
import localization from "@/locales/en";
import { searchButtonSX, searchFieldSX } from "./styles";

interface CollectionSearchProps {
  value: string;
  onChange: (value: string) => void;
  /** Always show the field (full width) instead of an expanding icon. */
  alwaysExpanded?: boolean;
  placeholder?: string;
}

export const CollectionSearch = ({
  value,
  onChange,
  alwaysExpanded = false,
  placeholder = localization.collection.searchPlaceholder,
}: CollectionSearchProps) => {
  const [expanded, setExpanded] = useState(false);

  function collapse() {
    onChange("");
    setExpanded(false);
  }

  if (!alwaysExpanded && !expanded && !value) {
    return (
      <IconButton
        aria-label={localization.collection.searchOpen}
        onClick={() => setExpanded(true)}
        sx={searchButtonSX}
      >
        <Search />
      </IconButton>
    );
  }

  return (
    <TextField
      autoFocus={!alwaysExpanded}
      fullWidth={alwaysExpanded}
      size={alwaysExpanded ? "small" : "medium"}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onBlur={() => !alwaysExpanded && !value && setExpanded(false)}
      onKeyDown={(e) => !alwaysExpanded && e.key === "Escape" && collapse()}
      placeholder={placeholder}
      sx={alwaysExpanded ? undefined : searchFieldSX}
      slotProps={{
        htmlInput: { "aria-label": localization.collection.searchLabel },
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <Search />
            </InputAdornment>
          ),
          endAdornment: value ? (
            <InputAdornment position="end">
              <IconButton
                size="small"
                aria-label={localization.collection.searchClose}
                // Prevent the input blurring (and collapsing) before the click lands.
                onMouseDown={(e) => e.preventDefault()}
                onClick={alwaysExpanded ? () => onChange("") : collapse}
              >
                <Clear />
              </IconButton>
            </InputAdornment>
          ) : undefined,
        },
      }}
    />
  );
};
