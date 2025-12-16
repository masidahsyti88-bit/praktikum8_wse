import { read, write } from '../utils/jsonDb.js';
import { nanoid } from 'nanoid';

export const findByEmail = (email) =>
    read('users.json').find(u => u.email === email);

export const createUser = (user) => {
    const users = read('users.json');
    users.push({ id: nanoid(), ...user });
    write('users.json', users);
    return user;
};