import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { UserService } from './user.service';
import { User } from '../modal/user-modal';

describe('UserService', () => {
  let service: UserService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule]
    });
    service = TestBed.inject(UserService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should get users', () => {
    const apiUsers = [
      {
        id: 1,
        name: 'User 1',
        username: 'user1',
        email: 'user1@example.com',
        phone: '123-456-7890',
        website: 'user1.com'
      },
      {
        id: 2,
        name: 'User 2',
        username: 'user2',
        email: 'user2@example.com',
        phone: '098-765-4321',
        website: 'user2.com'
      }
    ];

     service.getUsers().subscribe(users => {
    expect(users.length).toBe(2);
    expect(users[0].id).toBe(1);
    expect(users[1].id).toBe(2);
    expect(users[0].status).toBeTruthy();
    expect(users[1].status).toBeTruthy();
    if (users[0].status) {
      expect(['ACTIVE', 'INACTIVE']).toContain(users[0].status);
    }
    if (users[1].status) {
      expect(['ACTIVE', 'INACTIVE']).toContain(users[1].status);
    }
  });

    const req = httpMock.expectOne('https://jsonplaceholder.typicode.com/users');
    expect(req.request.method).toBe('GET');
    req.flush(apiUsers);
  });

  it('should get user by id', () => {
    const apiUser = {
      id: 1,
      name: 'Test User',
      username: 'testuser',
      email: 'test@example.com',
      phone: '123-456-7890',
      website: 'test.com'
    };

    service.getUserById(1).subscribe(user => {
    expect(user).toBeTruthy();
    if (user) {
      expect(user.id).toBe(1);
      expect(user.name).toBe('Test User');
      expect(user.status).toBeTruthy();
      if (user.status) {
        expect(['ACTIVE', 'INACTIVE']).toContain(user.status);
      }
    }
  });

    const req = httpMock.expectOne('https://jsonplaceholder.typicode.com/users/1');
    expect(req.request.method).toBe('GET');
    req.flush(apiUser);
  });

  it('should update user status', () => {
    const users: User[] = [
      {
        id: 1,
        name: 'User 1',
        username: 'user1',
        email: 'user1@example.com',
        phone: '123',
        website: 'web1.com',
        status: 'ACTIVE'
      } as User
    ];

    service['usersSubject'].next(users);
    service.updateUserStatus(1, 'INACTIVE');

    const updatedUser = service.getCachedUser(1);
    expect(updatedUser).toBeDefined();
    expect(updatedUser!.status).toBe('INACTIVE');
  });

  it('should save and retrieve statuses from localStorage', () => {
    const apiUsers = [
      {
        id: 1,
        name: 'User 1',
        username: 'user1',
        email: 'user1@example.com',
        phone: '123',
        website: 'web1.com'
      }
    ];

    localStorage.setItem('user_statuses', JSON.stringify({ 1: 'INACTIVE' }));

    service.getUsers().subscribe(users => {
      expect(users[0].status).toBe('INACTIVE');
    });

    const req = httpMock.expectOne('https://jsonplaceholder.typicode.com/users');
    req.flush(apiUsers);
  });

  it('should clear saved statuses', () => {
    localStorage.setItem('user_statuses', JSON.stringify({ 1: 'ACTIVE' }));
    
    service.clearSavedStatuses();
    
    const saved = localStorage.getItem('user_statuses');
    expect(saved).toBeNull();
  });
});