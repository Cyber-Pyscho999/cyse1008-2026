"use client";

import { AppBar, Toolbar, Typography, Box, Divider } from "@mui/material";

export default function Layout({ children }) {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "navy" }}>
      {/* Header */}
      <AppBar position="static" sx={{ bgcolor: "#001a4d" }}>
        <Toolbar>
          <Typography variant="h6">Assignment 3 Header</Typography>
        </Toolbar>
      </AppBar>

      {/* Content area */}
      <Box
        sx={{
          p: 4,
          bgcolor: "rgba(255,255,255,0.9)",   // softer white
          borderRadius: 2,
          m: 3,
          color: "black",                     // readable text
        }}
      >
        <Divider sx={{ mb: 3 }} />
        {children}
      </Box>
    </Box>
  );
}