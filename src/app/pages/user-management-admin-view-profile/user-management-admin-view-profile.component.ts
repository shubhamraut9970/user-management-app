import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from 'src/app/services/user.service';
import { User } from 'src/app/modal/user-modal';

@Component({
  selector: 'app-user-management-admin-view-profile',
  templateUrl: './user-management-admin-view-profile.component.html',
  styleUrls: ['./user-management-admin-view-profile.component.scss'],
})
export class UserManagementAdminViewProfileComponent implements OnInit {
  user: User | null = null;
  isLoading: boolean = false;
  error: string = '';

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private userService: UserService,
  ) {}

  ngOnInit(): void {
    const userId = Number(this.route.snapshot.paramMap.get('id'));
    // console.log(userId);
    if (userId) {
      this.loadUser(userId);
    }
  }

  loadUser(id: number): void {
    this.isLoading = true;
    this.error = '';

    this.userService.getUserById(id).subscribe({
      next: (user) => {
        this.user = user || null;
        this.isLoading = false;
      },
      error: (err) => {
        this.error = 'Failed to load user details. Please try again.';
        this.isLoading = false;
        console.error('Error loading user:', err);
      },
    });
  }

  showFilterDropdown: boolean = false;
  toggleFilterTabDropdown() {
    this.showFilterDropdown = !this.showFilterDropdown;
  }

  goBack(): void {
    this.router.navigate(['/users']);
  }

  toggleStatus(): void {
    if (this.user) {
      const newStatus = this.user.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
      this.user.status = newStatus;
      this.userService.updateUserStatus(this.user.id, newStatus);
    }
  }
}
