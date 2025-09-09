import { TextField } from '@mui/material';

interface TagInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const TagInput: React.FC<TagInputProps> = ({ value, onChange }) => {
  return (
    <TextField
      label="Теги (разделенные символом ;)"
      value={value}
      onChange={onChange}
      fullWidth
      margin="normal"
      helperText="Например: работа; почта; дети"
    />
  );
};