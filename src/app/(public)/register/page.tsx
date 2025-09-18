'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Container, Paper, Typography, Alert, Stack, TextField, Button, Box
} from '@mui/material';
import { api } from '../../../lib/axios';

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null); setMsg(null); setLoading(true);
    try {
      await api.post('/users', form);
      setMsg('Conta criada! Redirecionando para login...');
      setTimeout(() => router.push('/login'), 900);
    } catch (error: any) {
      setErr(error?.response?.data?.message ?? 'Falha no registro');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container sx={{ minHeight: '100dvh', display: 'grid', placeItems: 'center', p: 2 }}>
      <Paper elevation={6} sx={{ p: { xs: 3, sm: 4 }, width: '100%' }}>
        <Box textAlign="center" mb={1}>
          <Typography variant="h4" fontWeight={800}>Registrar</Typography>
          <Typography variant="body2" color="text.secondary">
            Crie sua conta para começar
          </Typography>
        </Box>

        {msg && <Alert severity="success" sx={{ mb: 2 }}>{msg}</Alert>}
        {err && <Alert severity="error" sx={{ mb: 2 }}>{err}</Alert>}

        <Stack component="form" spacing={2.2} onSubmit={onSubmit}>
          <TextField
            label="Nome"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            autoComplete="name"
          />
          <TextField
            label="Email"
            type="email"
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
            autoComplete="email"
          />
          <TextField
            label="Senha (mín. 6)"
            type="password"
            value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })}
            autoComplete="new-password"
            helperText="Use pelo menos 6 caracteres"
          />
          <Button type="submit" variant="contained" disabled={loading}>
            {loading ? 'Criando...' : 'Criar conta'}
          </Button>
          <Button variant="text" onClick={() => router.push('/login')}>
            Já tem conta? Entrar
          </Button>
        </Stack>
      </Paper>
    </Container>
  );
}
