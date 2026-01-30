import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from 'src/app/services/user.service';
import { FormsModule } from '@angular/forms';
import { User } from 'src/app/modal/user-modal';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-user-management-admin',
  templateUrl: './user-management-admin.component.html',
  styleUrls: ['./user-management-admin.component.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule],
})
export class UserManagementAdminComponent implements OnInit, OnDestroy {
  @Input() user!: User;
  showAddUserDropdown: boolean = false;
  showFilterDropdown: boolean = false;
  users: User[] = [];
  filteredUsers: User[] = [];
  searchTerm: any = '';
  selectedFilter: 'All' | 'Active' | 'In-Active' = 'All';
  isLoading: boolean = false;
  error: string = '';
  private userSubscription?: Subscription;

  constructor(
    private userService: UserService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadUsers();

    this.userSubscription = this.userService.users$.subscribe({
      next: (users) => {
        if (users.length > 0) {
          this.users = users;
          this.applyFilters();
        }
      },
    });
  }

  ngOnDestroy(): void {
    if (this.userSubscription) {
      this.userSubscription.unsubscribe();
    }
  }

  loadUsers(): void {
    this.isLoading = true;
    this.error = '';

    this.userService.getUsers().subscribe({
      next: (users) => {
        this.users = users;
        this.applyFilters();
        this.isLoading = false;
      },
      error: (err) => {
        this.error = 'Failed to load users. Please try again.';
        this.isLoading = false;
        console.error('Error loading users:', err);
      },
    });
  }

  applyFilters(): void {
    let filtered = [...this.users];

    if (this.selectedFilter === 'Active') {
      filtered = filtered.filter((u) => u.status === 'ACTIVE');
    } else if (this.selectedFilter === 'In-Active') {
      filtered = filtered.filter((u) => u.status === 'INACTIVE');
    }

    if (this.searchTerm) {
      const search = this.searchTerm.toLowerCase();
      filtered = filtered.filter(
        (u) =>
          u.name.toLowerCase().includes(search) ||
          u.username.toLowerCase().includes(search),
      );
    }

    this.filteredUsers = filtered;
  }

  onFilterChange(filter: 'All' | 'Active' | 'In-Active'): void {
    this.selectedFilter = filter;
    this.applyFilters();
  }

  toggleUserStatus(user: User): void {
    const newStatus = user.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
    this.userService.updateUserStatus(user.id, newStatus);
  }

  getActiveCount(): number {
    return this.users.filter((u) => u.status === 'ACTIVE').length;
  }

  getInactiveCount(): number {
    return this.users.filter((u) => u.status === 'INACTIVE').length;
  }

  toggleAddUserDropdown(): void {
    this.showAddUserDropdown = !this.showAddUserDropdown;
  }

  toggleFilterTabDropdown() {
    this.showFilterDropdown = !this.showFilterDropdown;
  }

  viewProfile(user: any): void {
    this.router.navigate(['/users', user.id]);
  }
}
