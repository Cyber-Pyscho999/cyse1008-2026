
'use client';
import Link from "@mui/material/Link";
import { RouterLink } from "src/routes/components";

export default function Page() {
  return (
    <main style={{ padding: 24 }}>
      <h1>Assignment 3: My New Page</h1>

      <p>
        <strong>URL:</strong> /a3-yourname
      </p>

      <p>
        <strong>File:</strong> src/app/a3-yourname/page.jsx
      </p>

      <Link component={RouterLink} href="/">
        Back to Home
      </Link>
    </main>
  );
}
import { Button, Stack, Typography } from '@mui/material';
import { useRouter } from 'next/navigation';

export default function CheckoutCancelPage() {
  const router = useRouter();
  return (
    <Stack spacing={2} alignItems="center" sx={{ py: 8 }}>
      <Button variant="contained" onClick={() => router.push('/checkout')}>
        Back to checkout
      </Button>
    </Stack>
  );
}


