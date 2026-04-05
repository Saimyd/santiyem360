import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { 
    path: 'login', 
    loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent)
  },
  { 
    path: 'register', 
    loadComponent: () => import('./features/auth/register/register.component').then(m => m.RegisterComponent)
  },
  {
    path: 'admin',
    children: [
      { path: 'dashboard', loadComponent: () => import('./features/admin/dashboard/dashboard.component').then(m => m.DashboardComponent) },
      { path: 'personnel', loadComponent: () => import('./features/admin/personnel/personnel.component').then(m => m.PersonnelComponent) },
      { path: 'equipment', loadComponent: () => import('./features/admin/equipment-center/equipment-center.component').then(m => m.EquipmentCenterComponent) },
      { path: 'accounting', loadComponent: () => import('./features/admin/accounting/accounting.component').then(m => m.AccountingComponent) },
      { path: 'tasks', loadComponent: () => import('./features/admin/tasks-admin/tasks-admin.component').then(m => m.TasksAdminComponent) },
      { path: 'requests', loadComponent: () => import('./features/admin/requests-admin/requests-admin.component').then(m => m.AdminRequestsComponent) },
      { path: 'reports', loadComponent: () => import('./features/admin/reports/reports.component').then(m => m.ReportsComponent) },
      { path: 'audit-log', loadComponent: () => import('./features/admin/audit-log/audit-log.component').then(m => m.AuditLogComponent) },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },
  {
    path: 'user',
    children: [
      { path: 'wallet', loadComponent: () => import('./features/user/wallet/wallet.component').then(m => m.WalletComponent) },
      { path: 'my-items', loadComponent: () => import('./features/user/my-items/my-items.component').then(m => m.MyItemsComponent) },
      { path: 'requests', loadComponent: () => import('./features/user/requests/requests.component').then(m => m.UserRequestsComponent) },
      { path: 'tasks', loadComponent: () => import('./features/user/tasks-user/tasks-user.component').then(m => m.UserTasksComponent) },
      { path: 'profile', loadComponent: () => import('./features/user/profile/profile.component').then(m => m.ProfileComponent) },
      { path: 'documents', loadComponent: () => import('./features/user/documents-user/documents-user.component').then(m => m.DocumentsUserComponent) },
      { path: '', redirectTo: 'wallet', pathMatch: 'full' }
    ]
  },
  { path: '**', redirectTo: 'login' }
];
