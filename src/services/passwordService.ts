export const validateEntry = (data: any): string[] => {
  const errors: string[] = [];
  if (!data.title?.trim()) errors.push('Требуется название');
  if (!data.login?.trim()) errors.push('Требуется логин');
  if (!data.password?.trim()) errors.push('Требуется пароль');
  return errors;
};

export const parseTags = (tagStr: string): { text: string }[] => {
  return tagStr
    .split(';')
    .map((t) => t.trim())
    .filter(Boolean)
    .map((text) => ({ text }));
};

export const formatTagsToString = (tags: { text: string }[]): string => {
  return tags.map((t) => t.text).join('; ');
};

export const generatePassword = (length = 12): string => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%&*';
  let pass = '';
  for (let i = 0; i < length; i++) {
    pass += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return pass;
};