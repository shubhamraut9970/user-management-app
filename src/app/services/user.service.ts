import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, map, tap } from 'rxjs';
import { User } from '../modal/user-modal';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private apiUrl = 'https://jsonplaceholder.typicode.com/users';
  private STORAGE_KEY = 'user_statuses';

  private usersSubject = new BehaviorSubject<User[]>([]);
  public users$ = this.usersSubject.asObservable();

  constructor(private http: HttpClient) {}

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl).pipe(
      map((users) => {
        const savedStatuses = this.getSavedStatuses();

        return users.map(
          (user) =>
            ({
              ...user,
              status:
                savedStatuses[user.id] ||
                (Math.random() > 0.5 ? 'ACTIVE' : 'INACTIVE'),
            }) as User,
        );
      }),
      tap((users) => {
        this.usersSubject.next(users);
        this.saveStatuses(users);
      }),
    );
  }

  getUserById(id: number): Observable<User | undefined> {
    const currentUsers = this.usersSubject.value;
    const cachedUser = currentUsers.find((u) => u.id === id);

    if (cachedUser) {
      return new Observable((observer) => {
        observer.next(cachedUser);
        observer.complete();
      });
    }

    return this.http.get<User>(`${this.apiUrl}/${id}`).pipe(
      map((user) => {
        const savedStatuses = this.getSavedStatuses();
        const userWithStatus = {
          ...user,
          status:
            savedStatuses[user.id] ||
            (Math.random() > 0.5 ? 'ACTIVE' : 'INACTIVE'),
        } as User;

        const updatedUsers = [...this.usersSubject.value, userWithStatus];
        this.usersSubject.next(updatedUsers);

        this.saveStatuses(updatedUsers);

        return userWithStatus;
      }),
    );
  }

  updateUserStatus(userId: number, status: 'ACTIVE' | 'INACTIVE'): void {
    const currentUsers = this.usersSubject.value;
    const updatedUsers = currentUsers.map((user) =>
      user.id === userId ? { ...user, status } : user,
    );
    this.usersSubject.next(updatedUsers);

    this.saveStatuses(updatedUsers);
  }

  getCachedUser(userId: number): User | undefined {
    return this.usersSubject.value.find((u) => u.id === userId);
  }

  private saveStatuses(users: User[]): void {
    const statuses: { [key: number]: 'ACTIVE' | 'INACTIVE' } = {};
    users.forEach((user) => {
      if (user.status) {
        statuses[user.id] = user.status;
      }
    });
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(statuses));
  }

  private getSavedStatuses(): { [key: number]: 'ACTIVE' | 'INACTIVE' } {
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return {};
    }
  }

  clearSavedStatuses(): void {
    localStorage.removeItem(this.STORAGE_KEY);
  }
}
