import { useState, useEffect } from 'react';
import { Dialog, DialogActions, DialogContent, DialogTitle, Button } from '@mui/material';
import { FormField } from './FormField';
import { TagInput } from './TagInput';
import { usePasswordStore } from '@/stores/usePasswordStore';
import { validateEntry, generatePassword, parseTags } from '@/services/passwordService';
import type { PasswordEntry } from '@/types';

interface PasswordFormProps {
  open: boolean;
  initialData?: PasswordEntry;
  onClose: () => void;
}

export const PasswordForm: React.FC<PasswordFormProps> = ({ open, initialData, onClose }) => {
  const [formData, setFormData] = useState({
    title: '',
    url: '',
    login: '',
    password: '',
    tags: '',
    comment: '',
    isFavorite: false,
  });

  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    if (initialData) {
      setFormData({
        ...initialData,
        tags: initialData.tags.map((t) => t.text).join('; '),
      });
    } else {
      setFormData({
        title: '',
        url: '',
        login: '',
        password: '',
        tags: '',
        comment: '',
        isFavorite: false,
      });
    }
    setErrors([]);
  }, [initialData, open]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleGenerate = () => {
    setFormData((prev) => ({ ...prev, password: generatePassword() }));
  };

  const handleSubmit = () => {
    const validationErrors = validateEntry(formData);
    setErrors(validationErrors);
    if (validationErrors.length > 0) return;

    const { tags, ...rest } = formData;
    const processedTags = parseTags(tags);

    if (initialData) {
      usePasswordStore.getState().updateEntry(initialData.id, {
        ...rest,
        tags: processedTags,
      });
    } else {
      usePasswordStore.getState().addEntry({
        ...rest,
        tags: processedTags,
      });
    }
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{initialData ? 'Редактировать запись' : 'Добавить запись'}</DialogTitle>
      <DialogContent>
        <FormField
          name="title"
          label="Текст"
          value={formData.title}
          onChange={handleChange}
          required
          sx={{ mb: 2 }}
        />
        <FormField
          name="url"
          label="URL"
          value={formData.url}
          onChange={handleChange}
          type="url"
          sx={{ mb: 2 }}
        />
        <FormField
          name="login"
          label="Логин"
          value={formData.login}
          onChange={handleChange}
          required
          sx={{ mb: 2 }}
        />
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', mb: 2 }}>
          <FormField
            name="password"
            label="Пароль"
            value={formData.password}
            onChange={handleChange}
            type="password"
            required
            style={{ flex: 1 }}
          />
          <Button variant="outlined" size="small" onClick={handleGenerate}>
            Сгенерировать
          </Button>
        </div>
        <TagInput name="tags" value={formData.tags} onChange={handleChange} sx={{ mb: 2 }} />
        <FormField
          name="comment"
          label="Коментарий"
          value={formData.comment}
          onChange={handleChange}
          multiline
          rows={2}
          sx={{ mb: 2 }}
        />
        <div>
          <label>
            <input
              type="checkbox"
              name="Избранное"
              checked={formData.isFavorite}
              onChange={handleChange}
            />{' '}
            Избранное
          </label>
        </div>
        {errors.length > 0 && (
          <div style={{ color: 'red', marginTop: '10px' }}>
            {errors.map((err, i) => (
              <div key={i}>{err}</div>
            ))}
          </div>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Отменить</Button>
        <Button onClick={handleSubmit} variant="contained" color="primary">
          Сохранить
        </Button>
      </DialogActions>
    </Dialog>
  );
};