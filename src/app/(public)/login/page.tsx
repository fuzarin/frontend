'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Container, Paper, Typography, Alert, Stack, TextField, Button, Box
} from '@mui/material';
import { api } from '../../../lib/axios';
import { useAuth } from '../../../context/AuthContext';

export default function LoginPage() {
  const { login, token } = useAuth();
  const router = useRouter();

  const [form, setForm] = useState({ email: '', password: '' });
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const setEmail = (v: string) => setForm(f => ({ ...f, email: v.trim() }));
  const setPassword = (v: string) => setForm(f => ({ ...f, password: v }));

  useEffect(() => {
    if (token) router.replace('/');
  }, [token, router]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    setLoading(true);

    try {
      const { data } = await api.post('/auth/login', form);
      login(data.access_token, data.user);
      router.replace('/');
    } catch (error: any) {
      setErr(error?.response?.data?.message ?? 'Falha no login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container sx={{ minHeight: '100dvh', display: 'grid', placeItems: 'center', p: 2 }}>
      <Paper elevation={6} sx={{ p: { xs: 3, sm: 4 }, width: '100%', maxWidth: 400 }}>
        <Typography variant="h4" fontWeight={800} textAlign="center" mb={2}>
          Entrar
        </Typography>

        {err && <Alert severity="error" sx={{ mb: 2 }}>{err}</Alert>}

        <Stack component="form" onSubmit={onSubmit} spacing={2}>
          <TextField
            label="Email"
            type="email"
            name="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <TextField
            label="Senha"
            type="password"
            name="password"
            autoComplete="current-password"
            value={form.password}
            onChange={(e) => setPassword(e.target.value)}
            required
            inputProps={{ minLength: 6 }}
          />
          <Button type="submit" variant="contained" disabled={loading}>
            {loading ? 'Entrando...' : 'Entrar'}
          </Button>
        </Stack>

        {/* Aqui entra o "Não tem conta?" */}
        <Box mt={3} textAlign="center">
          <Typography variant="body2" color="text.secondary">
            Não tem conta?{' '}
            <Link href="/register" style={{ color: '#1976d2', textDecoration: 'none', fontWeight: 600 }}>
              Registrar
            </Link>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
}
