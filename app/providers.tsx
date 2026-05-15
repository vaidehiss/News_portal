"use client";
import { ApolloProvider } from "@apollo/client";
import client from "@/lib/apollo-client";
import { BookmarkProvider } from "@/lib/bookmarks";
import { ThemeProvider } from "@/lib/theme";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ApolloProvider client={client}>
      <ThemeProvider>
        <BookmarkProvider>
          {children}
        </BookmarkProvider>
      </ThemeProvider>
    </ApolloProvider>
  );
}
