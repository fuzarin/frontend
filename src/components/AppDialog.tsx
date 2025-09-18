import * as React from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  IconButton
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

type AppDialogProps = {
  open: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  children: React.ReactNode;
  actions?: React.ReactNode;
  fullWidth?: boolean;
  maxWidth?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | false;
  disableCloseWhenLoading?: boolean;
  loading?: boolean;
};

export default function AppDialog({
  open,
  onClose,
  title,
  children,
  actions,
  fullWidth = true,
  maxWidth = 'sm',
  disableCloseWhenLoading = true,
  loading = false,
}: AppDialogProps) {
  const handleClose = () => {
    if (disableCloseWhenLoading && loading) return;
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth={fullWidth}
      maxWidth={maxWidth}
      disableEscapeKeyDown={disableCloseWhenLoading && loading}
    >
      {title !== undefined && (
        // NÃO envolva em Typography; deixe o DialogTitle cuidar disso
        <DialogTitle sx={{ pr: 6 }}>
          {title}
          <IconButton
            aria-label="fechar"
            onClick={handleClose}
            sx={{ position: 'absolute', right: 8, top: 8 }}
            size="small"
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </DialogTitle>
      )}

      <DialogContent dividers>{children}</DialogContent>
      {actions && <DialogActions>{actions}</DialogActions>}
    </Dialog>
  );
}
