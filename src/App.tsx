import { useEffect, useState } from 'react';
import { Button, Container, Typography, Box } from '@mui/material';
import { PasswordList } from './components/PasswordList';
import { PasswordForm } from './components/PasswordForm';
import { usePasswordStore } from './stores/usePasswordStore';
import { exportData, importData } from './utils/exportImport';

function App() {
  const [formOpen, setFormOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<null | any>(null);
  const loadEntries = usePasswordStore((state) => state.load);

  useEffect(() => {
    loadEntries();
  }, [loadEntries]);

  const handleEdit = (entry: any) => {
    setEditingEntry(entry);
    setFormOpen(true);
  };

  const handleClose = () => {
    setFormOpen(false);
    setEditingEntry(null);
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Typography variant="h4" component="h1" className="title">
        Password Manager
      </Typography>

      <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
        <Button
          variant="contained"
          color="primary"
          onClick={() => setFormOpen(true)}
          className="glass-button"
          sx={{
            backgroundColor: '#6c5ce7',
            '&:hover': {
              backgroundColor: '#5a4bcf',
            },
          }}
        >
          Добавить пароль
        </Button>
        <Button
          variant="outlined"
          onClick={exportData}
          className="glass-button"
          sx={{
            borderColor: '#6c5ce7',
            color: '#6c5ce7',
          }}
        >
          Экспорт
        </Button>
        <Button
          variant="outlined"
          component="label"
          className="glass-button"
          sx={{
            borderColor: '#6c5ce7',
            color: '#6c5ce7',
          }}
        >
          Импорт
          <input type="file" hidden accept=".json" onChange={importData} />
        </Button>
      </Box>

      <PasswordList />

      <PasswordForm open={formOpen} initialData={editingEntry} onClose={handleClose} />
    </Container>
  );
}

export default App;