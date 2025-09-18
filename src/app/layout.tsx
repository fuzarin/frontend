import type { Metadata } from "next";
import { ReactNode } from "react";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v14-appRouter";
import { theme } from "@/theme";
import { AuthProvider } from "@/context/AuthContext";

export const metadata: Metadata = {
  title: "Project App",
  description: "Frontend Next.js para o backend NestJS",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body style={{ margin: 0, background: "linear-gradient(180deg,#f7f9ff 0%,#eef2ff 100%)" }}>
        <AppRouterCacheProvider options={{ key: "mui", prepend: true }}>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            <AuthProvider>{children}</AuthProvider>
          </ThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
