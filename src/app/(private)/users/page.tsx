'use client';

import { useEffect, useState } from 'react';
import {
  Box, Paper, Typography, Table, TableBody, TableCell,
  TableHead, TableRow, CircularProgress, TableContainer,
  IconButton, Tooltip, Alert, TextField, Button, Stack
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { api } from '@/lib/axios';
import AppDialog from '@/components/AppDialog';

type User = { id: string; name: string; email: string };

export default function UsersPage() {
  const [data, setData] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);

  // modal de edição
  const [openEdit, setOpenEdit] = useState(false);
  const [editing, setEditing] = useState<User | null>(null);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get<User[]>('/users');
        setData(data);
      } catch (e: any) {
        setErr(e?.response?.data?.message ?? 'Falha ao carregar usuários');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // abrir modal preenchendo com o usuário
  const openEditDialog = (u: User) => {
    setEditing(u);
    setForm({ name: u.name ?? '', email: u.email ?? '', password: '' });
    setOpenEdit(true);
  };
  const closeEditDialog = () => {
    if (saving) return;
    setOpenEdit(false);
    setSaving(false);
  };

  const handleEdit = (id: string) => {
    const u = data.find((x) => x.id === id);
    if (u) openEditDialog(u);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Tem certeza que deseja excluir este usuário?')) {
      try {
        await api.delete(`/users/${id}`);
        setData(prev => prev.filter(u => u.id !== id));
      } catch (e) {
        alert('Erro ao excluir usuário.');
        console.error(e);
      }
    }
  };

  const submitEdit = async () => {
    if (!editing) return;
    setSaving(true);
    try {
      const payload: any = { name: form.name, email: form.email };
      if (form.password.trim()) payload.password = form.password;

      const { data: updated } = await api.patch<User>(`/users/${editing.id}`, payload);

      // atualiza a linha editada na tabela
      setData(prev => prev.map(u => (u.id === editing.id ? { ...u, ...updated } : u)));
      closeEditDialog();
    } catch (e: any) {
      alert(e?.response?.data?.message ?? 'Falha ao salvar alterações');
      setSaving(false);
    }
  };

  // ações do rodapé do modal reutilizável
  const editActions = (
    <>
      <Button onClick={closeEditDialog} disabled={saving}>Cancelar</Button>
      <Button onClick={submitEdit} variant="contained" disabled={saving}>
        {saving ? 'Salvando...' : 'Salvar'}
      </Button>
    </>
  );

  return (
    <Box>
      <Typography variant="h4" fontWeight={800} mb={2}>
        Usuários
      </Typography>

      {err && <Alert severity="error" sx={{ mb: 2 }}>{err}</Alert>}

      <TableContainer component={Paper} sx={{ width: '100%' }}>
        {loading ? (
          <Box sx={{ display: 'grid', placeItems: 'center', height: 160 }}>
            <CircularProgress />
          </Box>
        ) : (
          <Table size="small" aria-label="tabela de usuários">
            <TableHead>
              <TableRow>
                <TableCell>#</TableCell>
                <TableCell>Nome</TableCell>
                <TableCell>Email</TableCell>
                <TableCell align="center">Ações</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data.map((u, index) => (
                <TableRow key={u.id} hover>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{u.name}</TableCell>
                  <TableCell>{u.email}</TableCell>
                  <TableCell align="center" sx={{ whiteSpace: 'nowrap' }}>
                    <Tooltip title="Editar">
                      <IconButton
                        aria-label={`editar ${u.name}`}
                        color="primary"
                        onClick={() => handleEdit(u.id)}
                      >
                        <EditIcon />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Excluir">
                      <IconButton
                        aria-label={`excluir ${u.name}`}
                        color="error"
                        onClick={() => handleDelete(u.id)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))}
              {data.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4} align="center">
                    Nenhum usuário encontrado.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        )}
      </TableContainer>

      {/* Modal reutilizável */}
      <AppDialog
        open={openEdit}
        onClose={closeEditDialog}
        title="Editar usuário"
        actions={editActions}
        loading={saving}
        maxWidth="sm"
      >
        <Stack spacing={2} pt={1}>
          <TextField
            label="Nome"
            value={form.name}
            onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))}
            required
            variant="outlined"
            fullWidth
            InputLabelProps={{ shrink: true }}
            autoFocus
          />
          <TextField
            label="Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm(f => ({ ...f, email: e.target.value }))}
            required
            variant="outlined"
            fullWidth
            InputLabelProps={{ shrink: true }}
          />
          <TextField
            label="Nova senha (opcional)"
            type="password"
            value={form.password}
            onChange={(e) => setForm(f => ({ ...f, password: e.target.value }))}
            inputProps={{ minLength: 6 }}
            helperText="Deixe em branco para manter a senha atual"
            variant="outlined"
            fullWidth
            InputLabelProps={{ shrink: true }}
          />
        </Stack>
      </AppDialog>
    </Box>
  );
}
