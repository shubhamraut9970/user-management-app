import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  HostListener,
  OnInit,
  Output,
} from '@angular/core';
import { RouterModule } from '@angular/router';

interface MenuItem {
  icon: string;
  label: string;
  route: string;
  active?: boolean;
  enabled?: boolean;
}

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss'],
})
export class SidebarComponent implements OnInit {
  @Output() sidebarToggle = new EventEmitter<boolean>();
  menuItems: MenuItem[] = [
    {
      icon: 'assets/icons/layout.png',
      label: 'Dashboard',
      route: '/dashboard',
      enabled: false,
    },
    {
      icon: 'assets/icons/ChartLineUp.png',
      label: 'Reports & Analytics',
      route: '/reports',
      enabled: false,
    },
    {
      icon: 'assets/icons/users.png',
      label: 'Users',
      route: '/users',
      active: true,
      enabled: true,
    },
    {
      icon: 'assets/icons/FirstAidKit.png',
      label: 'Emergency',
      route: '/emergency',
      enabled: false,
    },
    {
      icon: 'assets/icons/Warning.png',
      label: 'Complaints',
      route: '/complaints',
      enabled: false,
    },
    {
      icon: 'assets/icons/assignment_ind.png',
      label: 'Attendance',
      route: '/attendance',
      enabled: false,
    },
    {
      icon: 'assets/icons/CalendarCheck.png',
      label: 'Leaves',
      route: '/leaves',
      enabled: false,
    },
    {
      icon: 'assets/icons/ForkKnife.png',
      label: 'Hostel Mess',
      route: '/mess',
      enabled: false,
    },
    {
      icon: 'assets/icons/CurrencyInr.png',
      label: 'Fees',
      route: '/fees',
      enabled: false,
    },
    {
      icon: 'assets/icons/Barbell.png',
      label: 'Amenities',
      route: '/amenities',
      enabled: false,
    },
    {
      icon: 'assets/icons/clipboard.png',
      label: 'Inventory',
      route: '/inventory',
      enabled: false,
    },
    {
      icon: 'assets/icons/user-check.png',
      label: 'Visitors',
      route: '/visitors',
      enabled: false,
    },
    {
      icon: 'assets/icons/ChatCircleDots.png',
      label: 'Community',
      route: '/community',
      enabled: false,
    },
    {
      icon: 'assets/icons/Group 235.png',
      label: 'Laundry',
      route: '/laundry',
      enabled: false,
    },
    {
      icon: 'assets/icons/Door.png',
      label: 'Rooms Allocation',
      route: '/rooms',
      enabled: false,
    },
    {
      icon: 'assets/icons/Package.png',
      label: 'Parcel',
      route: '/parcel',
      enabled: false,
    },
  ];
  isCollapsed = false;

  ngOnInit() {
    if (window.innerWidth <= 768) {
      this.isCollapsed = true;
    }
  }

  @HostListener('window:resize')
  onResize() {
    if (window.innerWidth <= 768) {
      this.isCollapsed = true;
    }
  }

  toggleSidebar() {
    this.isCollapsed = !this.isCollapsed;
    this.sidebarToggle.emit(this.isCollapsed);
  }
}
