import { useState, useMemo } from 'react';
import type { PasswordEntry } from '@/types';

interface UseSearchFilterProps {
  data: PasswordEntry[];
}

export const useSearchFilter = ({ data }: UseSearchFilterProps) => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'favorite'>('all');

  const filtered = useMemo(() => {
    return data
      .filter((item) => (filter === 'favorite' ? item.isFavorite : true))
      .filter((item) =>
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.tags.some((t) => t.text.toLowerCase().includes(search.toLowerCase())) ||
        item.login.toLowerCase().includes(search.toLowerCase())
      );
  }, [data, search, filter]);

  return {
    filtered,
    search,
    setSearch,
    filter,
    setFilter,
  };
};