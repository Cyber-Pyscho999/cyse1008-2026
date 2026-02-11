"use client";

import { Button, Stack, Link } from "@mui/material";
import { RouterLink } from "src/routes/components";

export default function Page() {
  return (
    <main style={{ padding: 24 }}>
      <h1>Assignment 3: My New Page</h1>

      <p>
        <strong>URL:</strong> /a3-renz
      </p>

      <p>
        <strong>File:</strong> src/app/a3-renz/page.jsx
      </p>

      <Stack spacing={2} sx={{ mt: 3 }}>
        {/* MUI Link using RouterLink */}
        <Link component={RouterLink} href="/">
          Back to Home
        </Link>

        {/* MUI Button also going to Home */}
        <Button
          variant="contained"
          component={RouterLink}
          href="/"
        >
          Go to Home
        </Button>
      </Stack>
    </main>
  );
}