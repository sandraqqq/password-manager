import { usePasswordStore } from '@/stores/usePasswordStore';
import { PasswordItem } from './PasswordItem';
import { useSearchFilter } from '@/composables/useSearchFilter';
import { TextField, MenuItem, FormControl, InputLabel, Select, Box } from '@mui/material';

export const PasswordList: React.FC = () => {
  const entries = usePasswordStore((state) => state.entries);

  const { filtered, search, setSearch, filter, setFilter } = useSearchFilter({ data: entries });

  return (
    <Box sx={{ mt: 3 }}>
      <Box sx={{ display: 'flex', gap: 2, mb: 2, flexWrap: 'wrap' }}>
        <TextField
          label="Поиск..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          size="small"
          sx={{
            flexGrow: 1,
            minWidth: 200,
            '& .MuiOutlinedInput-root': {
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '8px',
            },
          }}
        />
        <FormControl size="small" sx={{ minWidth: 120 }}>
          <InputLabel>Фильтр</InputLabel>
          <Select value={filter} label="Filter" onChange={(e) => setFilter(e.target.value as any)}>
            <MenuItem value="all">Все</MenuItem>
            <MenuItem value="favorite">Избранные</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {filtered.length === 0 ? (
        <p className="subtitle">Упс! Записей не найдено</p>
      ) : (
        filtered.map((entry) => <PasswordItem key={entry.id} entry={entry} />)
      )}
    </Box>
  );
};