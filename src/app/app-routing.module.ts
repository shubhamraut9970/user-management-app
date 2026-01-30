import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserManagementAdminComponent } from './pages/user-management-admin/user-management-admin.component';
import { UserManagementAdminViewProfileComponent } from './pages/user-management-admin-view-profile/user-management-admin-view-profile.component';
const routes: Routes = [
  { path: '', redirectTo: '/users', pathMatch: 'full' },
  { path: 'users', component: UserManagementAdminComponent },
    { path: 'users/:id', component: UserManagementAdminViewProfileComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
