import { useState } from 'react';
import { IconButton, Tooltip, Box, Typography, Snackbar } from '@mui/material';
import { ContentCopy, Delete, Visibility, VisibilityOff, Star, StarBorder } from '@mui/icons-material';
import { usePasswordStore } from '@/stores/usePasswordStore';
import { PasswordEntry } from '@/types';
import { copyToClipboard } from '@/utils/clipboard';

interface PasswordItemProps {
  entry: PasswordEntry;
}

export const PasswordItem: React.FC<PasswordItemProps> = ({ entry }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [open, setOpen] = useState(false);

  const updateEntry = usePasswordStore((state) => state.updateEntry);
  const deleteEntry = usePasswordStore((state) => state.deleteEntry);

  const handleCopy = async () => {
    const success = await copyToClipboard(entry.password);
    if (success) setOpen(true);
  };

  const toggleFavorite = () => {
    updateEntry(entry.id, { isFavorite: !entry.isFavorite });
  };

  return (
    <Box className="glass-card">
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <Typography variant="h6" color="white">
          {entry.title}
        </Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Tooltip title={entry.isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}>
            <IconButton size="small" onClick={toggleFavorite}>
              {entry.isFavorite ? <Star color="primary" /> : <StarBorder />}
            </IconButton>
          </Tooltip>
          <Tooltip title="Копировать пароль">
            <IconButton size="small" onClick={handleCopy}>
              <ContentCopy fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title={showPassword ? 'Скрыть' : 'Показать'}>
            <IconButton size="small" onClick={() => setShowPassword((prev) => !prev)}>
              {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
            </IconButton>
          </Tooltip>
          <Tooltip title="Удалить">
            <IconButton size="small" color="error" onClick={() => window.confirm('Delete?') && deleteEntry(entry.id)}>
              <Delete fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>

      {entry.url && <Typography variant="body2" color="#b0b0b0"> {entry.url}</Typography>}
      <Typography variant="body1" color="#e0e0e0">Логин: <code>{entry.login}</code></Typography>
      <Typography variant="body1" color="#e0e0e0">Пароль: <code>{showPassword ? entry.password : '••••••••'}</code></Typography>
      {entry.tags.length > 0 && (
        <Typography variant="body2" color="#b0b0b0">
          Tags: {entry.tags.map((t, i) => (
            <span key={i} style={{ background: '#2d2d2d', padding: '2px 6px', borderRadius: '12px', fontSize: '0.8em', margin: '0 2px' }}>
              {t.text}
            </span>
          ))}
        </Typography>
      )}
      {entry.comment && <Typography variant="body2" color="#b0b0b0"><em>{entry.comment}</em></Typography>}
      <Typography variant="caption" color="#666">
        Опубликованно: {new Date(entry.createdAt).toLocaleDateString()}
      </Typography>

      <Snackbar
        open={open}
        autoHideDuration={2000}
        onClose={() => setOpen(false)}
        message="Пароль скопировался"
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      />
    </Box>
  );
};