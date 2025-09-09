import { usePasswordStore } from '@/stores/usePasswordStore';

export const exportData = () => {
  const data = usePasswordStore.getState().entries;
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'passwords.json';
  a.click();
  URL.revokeObjectURL(url);
};

export const importData = (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (event) => {
    try {
      const parsed = JSON.parse(event.target?.result as string);
      usePasswordStore.setState({ entries: parsed });
      alert('Импорт успешен!');
    } catch (err) {
      alert('Ошибка');
    }
  };
  reader.readAsText(file);
};