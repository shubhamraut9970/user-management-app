import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent {
  hostelName = 'GHRCE BOYS HOSTEL';
  hostelLocation = 'Shradha Park, Nagpur';
  userName = 'Vaibhav';
  userRole = 'Hostel Warden';

  showAddUserDropdown: boolean = false;

  toggleAddUserDropdown(): void {
    this.showAddUserDropdown = !this.showAddUserDropdown;
  }
}
