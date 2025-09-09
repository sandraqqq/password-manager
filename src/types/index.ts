export interface PasswordEntry {
  id: string;
  title: string;
  url?: string;
  login: string;
  password: string;
  tags: { text: string }[];
  comment?: string;
  createdAt: string;
  updatedAt: string;
  isFavorite: boolean;
}