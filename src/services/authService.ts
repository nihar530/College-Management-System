import { User } from '../types';

const USERS_KEY = 'cmis_users';
const CURRENT_USER_KEY = 'cmis_current_user';

export class AuthService {
  static getUsers(): User[] {
    const users = localStorage.getItem(USERS_KEY);
    return users ? JSON.parse(users) : [];
  }

  static saveUsers(users: User[]): void {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  static getCurrentUser(): User | null {
    const user = localStorage.getItem(CURRENT_USER_KEY);
    return user ? JSON.parse(user) : null;
  }

  static setCurrentUser(user: User): void {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  }

  static clearCurrentUser(): void {
    localStorage.removeItem(CURRENT_USER_KEY);
  }

  static register(userData: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    role?: 'student' | 'faculty' | 'admin';
  }): { success: boolean; message: string; user?: User } {
    const users = this.getUsers();
    
    if (users.find(u => u.email === userData.email)) {
      return {
        success: false,
        message: 'User is already registered. Please login to the application.'
      };
    }

    const newUser: User = {
      id: Date.now().toString(),
      email: userData.email,
      password: userData.password,
      firstName: userData.firstName,
      lastName: userData.lastName,
      role: userData.role || 'student',
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    this.saveUsers(users);

    return {
      success: true,
      message: 'User registered successfully!',
      user: newUser
    };
  }

  static login(email: string, password: string): { success: boolean; message: string; user?: User } {
    const users = this.getUsers();
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
      this.setCurrentUser(user);
      return {
        success: true,
        message: 'Login successful!',
        user
      };
    }

    return {
      success: false,
      message: 'Invalid email or password.'
    };
  }

  static logout(): void {
    this.clearCurrentUser();
  }

  static isLoggedIn(): boolean {
    return this.getCurrentUser() !== null;
  }
}