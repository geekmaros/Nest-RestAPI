import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  // array of 5 users objects with id, name, email and role
  private users = [
    { id: 1, name: 'John', email: '', role: 'INTERN' },
    { id: 2, name: 'Jane', email: '', role: 'ENGINEER' },
    { id: 3, name: 'Bob', email: '', role: 'ADMIN' },
    { id: 4, name: 'Mary', email: '', role: 'INTERN' },
    { id: 5, name: 'Sue', email: '', role: 'ENGINEER' },
  ];

  findAll(role?: 'INTERN' | 'ENGINEER' | 'ADMIN') {
    if (role) return this.users.filter((user) => user.role == role);

    return this.users;
  }

  findOne(id: number) {
    const user = this.users.find((user) => user.id == id);

    return user;
  }

  create(user: {
    name: string;
    email: string;
    role: 'INTERN' | 'ENGINEER' | 'ADMIN';
  }) {
    const id = Math.max(...this.users.map((user) => user.id)) + 1;

    const newUser = {
      id,
      ...user,
    };

    this.users.push(newUser);
    return newUser;
  }

  update(
    id: number,
    userUpdate: {
      name?: string;
      email?: string;
      role?: 'INTERN' | 'ENGINEER' | 'ADMIN';
    },
  ) {
    this.users = this.users.map((user) => {
      if (user.id === id) {
        return { ...user, ...userUpdate };
      }
      return user;
    });
    return this.findOne(id);
  }

  delete(id: number) {
    const removedUser = this.findOne(id);
    this.users = this.users.filter((user) => user.id !== id);

    return removedUser;
  }
}
