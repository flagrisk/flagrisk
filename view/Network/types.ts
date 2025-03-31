export type Contact = {
  id: string;
  name: string;
  phone?: string;
  avatar: string;
  status: 'member' | 'invite';
};
