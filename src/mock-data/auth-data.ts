import { User } from '@app/shared/models/user.type';

export const mockUsers: User[] = [
  {
    name: 'Admin',
    email: 'admin@gmail.com',
    password: '123456',
    isAdmin: true,
  },
  {
    name: 'IvanUs',
    email: 'user@gmail.com',
    password: '123456',
  },
  {
    name: 'Иван Иванов',
    email: 'ivan@gmail.com',
    password: 'password123',
  },
  {
    name: 'Мария Петрова',
    email: 'maria@gmail.com',
    password: 'securePass456',
  },
  {
    name: 'Алексей Сидоров',
    email: 'alexey@gmail.com',
    password: 'qwerty789',
  },
  {
    name: 'Екатерина Волкова',
    email: 'ekaterina@gmail.com',
    password: 'pass123word',
  },
  {
    name: 'Дмитрий Козлов',
    email: 'dmitry@gmail.com',
    password: 'admin12345',
  },
];
