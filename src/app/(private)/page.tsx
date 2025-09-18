import { Stack, Paper, Typography } from '@mui/material';

export default function DashboardPage() {
  return (
    <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
      <Paper sx={{ p: 2, flex: 1 }}>
        <Typography variant="subtitle2" color="text.secondary">Usuários</Typography>
        <Typography variant="h4" fontWeight={800}>128</Typography>
        <Typography variant="body2" color="text.secondary">+12 este mês</Typography>
      </Paper>
      <Paper sx={{ p: 2, flex: 1 }}>
        <Typography variant="subtitle2" color="text.secondary">Clientes</Typography>
        <Typography variant="h4" fontWeight={800}>56</Typography>
        <Typography variant="body2" color="text.secondary">+4 esta semana</Typography>
      </Paper>
      <Paper sx={{ p: 2, flex: 1 }}>
        <Typography variant="subtitle2" color="text.secondary">Receita</Typography>
        <Typography variant="h4" fontWeight={800}>R$ 12.300</Typography>
        <Typography variant="body2" color="text.secondary">+8% vs mês passado</Typography>
      </Paper>
    </Stack>
  );
}