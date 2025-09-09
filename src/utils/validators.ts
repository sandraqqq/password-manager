import type { PasswordEntry } from '@/types';

export const validatePasswordEntry = (data: Partial<PasswordEntry>): string[] => {
  const errors: string[] = [];

  if (!data.title || !data.title.trim()) {
    errors.push('Title is required');
  }

  if (!data.login || !data.login.trim()) {
    errors.push('Login is required');
  }

  if (!data.password || !data.password.trim()) {
    errors.push('Password is required');
  }

  if (data.url && !isValidUrl(data.url)) {
    errors.push('Invalid URL format');
  }

  return errors;
};

const isValidUrl = (url: string): boolean => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};