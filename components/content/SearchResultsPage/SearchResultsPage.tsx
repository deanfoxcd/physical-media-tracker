"use client";

import { useEffect } from "react";
import { Box, CircularProgress, Stack, TextField } from "@mui/material";
import { SearchResultCard } from "../SearchResultCard/SearchResultCard";
import localization from "@/locales/en";
import { useMovieSearch } from "@/hooks/useSearch";
import { ActionButton } from "../../blocks/ActionButton";
import { Header } from "../../blocks/Header/Header";
import { useAuth } from "@/contexts/AuthContext";
import { LoginPage } from "../LoginPage/LoginPage";
import {
  contentStackSX,
  loadingStackSX,
  searchButtonSX,
  searchFieldSX,
  searchRowSX,
} from "./styles";

interface SearchResultsPageProps {
  initialQuery: string;
}

export const SearchResultsPage = ({ initialQuery }: SearchResultsPageProps) => {
  const { user, loading: authLoading } = useAuth();
  const { query, setQuery, results, loading, hasMore, search, loadMore } =
    useMovieSearch();

  useEffect(() => {
    if (initialQuery) {
      setQuery(initialQuery);
      search(initialQuery);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialQuery]);

  if (authLoading) {
    return (
      <Stack sx={loadingStackSX}>
        <CircularProgress />
      </Stack>
    );
  }

  if (!user) {
    return <LoginPage />;
  }

  return (
    <>
      <Header />
      <Stack spacing={2} sx={contentStackSX}>
        <Stack sx={searchRowSX}>
          <TextField
            label={localization.search.label}
            variant="outlined"
            size="small"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && search()}
            sx={searchFieldSX}
          />
          <ActionButton
            onClick={() => search()}
            disabled={loading}
            sx={searchButtonSX}
          >
            {loading
              ? localization.search.searchLoading
              : localization.search.buttonText}
          </ActionButton>
        </Stack>

        {results.map((item) => (
          <Box key={item.id}>
            <SearchResultCard item={item} />
          </Box>
        ))}

        {hasMore && (
          <ActionButton onClick={loadMore} disabled={loading}>
            {loading
              ? localization.search.loadMoreLoading
              : localization.search.loadMore}
          </ActionButton>
        )}
      </Stack>
    </>
  );
};
