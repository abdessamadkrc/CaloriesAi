import { Component, OnInit } from '@angular/core';
import { AdminService } from '../../services/admin.service';

@Component({
    selector: 'app-admin',
    template: `
        <div class="admin-container">
            <h2>👑 Admin Panel - User Management</h2>
            
            <div class="stats-bar">
                <div class="stat">
                    <span class="stat-value">{{ users.length }}</span>
                    <span class="stat-label">Total Users</span>
                </div>
                <div class="stat">
                    <span class="stat-value">{{ getAdminCount() }}</span>
                    <span class="stat-label">Admins</span>
                </div>
                <div class="stat">
                    <span class="stat-value">{{ users.length - getAdminCount() }}</span>
                    <span class="stat-label">Regular Users</span>
                </div>
            </div>

            <div class="loading" *ngIf="loading">Loading users...</div>
            <div class="error" *ngIf="error">{{ error }}</div>
            <div class="success" *ngIf="successMessage">{{ successMessage }}</div>

            <table class="users-table" *ngIf="!loading && users.length > 0">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Username</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr *ngFor="let user of users" [class.admin-row]="user.role === 'ADMIN'">
                        <td>{{ user.id }}</td>
                        <td>{{ user.username }}</td>
                        <td>{{ user.email || 'N/A' }}</td>
                        <td>
                            <span class="role-badge" [class.admin]="user.role === 'ADMIN'">
                                {{ user.role }}
                            </span>
                        </td>
                        <td class="actions">
                            <button 
                                *ngIf="user.role === 'USER'" 
                                class="btn-promote"
                                (click)="updateRole(user.id, 'ADMIN')">
                                ⬆️ Promote
                            </button>
                            <button 
                                *ngIf="user.role === 'ADMIN'" 
                                class="btn-demote"
                                (click)="updateRole(user.id, 'USER')">
                                ⬇️ Demote
                            </button>
                            <button 
                                class="btn-delete"
                                (click)="deleteUser(user)">
                                🗑️ Delete
                            </button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    `,
    styles: [`
        .admin-container {
            max-width: 900px;
            margin: 30px auto;
            padding: 20px;
        }
        h2 {
            text-align: center;
            color: #333;
            margin-bottom: 30px;
        }
        .stats-bar {
            display: flex;
            justify-content: space-around;
            background: linear-gradient(135deg, #e74c3c 0%, #c0392b 100%);
            padding: 20px;
            border-radius: 12px;
            margin-bottom: 30px;
            color: white;
        }
        .stat { text-align: center; }
        .stat-value { display: block; font-size: 28px; font-weight: bold; }
        .stat-label { font-size: 12px; opacity: 0.9; }
        .loading, .error, .success {
            text-align: center;
            padding: 15px;
            border-radius: 8px;
            margin-bottom: 20px;
        }
        .error { background: #fee; color: #c00; }
        .success { background: #efe; color: #080; }
        .users-table {
            width: 100%;
            border-collapse: collapse;
            background: white;
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 2px 15px rgba(0,0,0,0.1);
        }
        .users-table th, .users-table td {
            padding: 15px;
            text-align: left;
            border-bottom: 1px solid #eee;
        }
        .users-table th {
            background: #f8f9fa;
            font-weight: 600;
            color: #555;
        }
        .admin-row { background: #fff8e6; }
        .role-badge {
            padding: 5px 12px;
            border-radius: 15px;
            font-size: 12px;
            background: #e0e0e0;
        }
        .role-badge.admin {
            background: #ffd700;
            color: #333;
            font-weight: bold;
        }
        .actions { display: flex; gap: 8px; }
        .actions button {
            padding: 6px 12px;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            font-size: 12px;
        }
        .btn-promote { background: #27ae60; color: white; }
        .btn-demote { background: #f39c12; color: white; }
        .btn-delete { background: #e74c3c; color: white; }
        .actions button:hover { opacity: 0.8; }
    `]
})
export class AdminComponent implements OnInit {
    users: any[] = [];
    loading = true;
    error = '';
    successMessage = '';

    constructor(private adminService: AdminService) { }

    ngOnInit() {
        this.loadUsers();
    }

    loadUsers() {
        this.loading = true;
        this.adminService.getAllUsers().subscribe({
            next: (data) => {
                this.users = data;
                this.loading = false;
            },
            error: (err) => {
                this.error = 'Failed to load users. Make sure you have admin privileges.';
                this.loading = false;
            }
        });
    }

    getAdminCount(): number {
        return this.users.filter(u => u.role === 'ADMIN').length;
    }

    updateRole(userId: number, newRole: string) {
        this.adminService.updateUserRole(userId, newRole).subscribe({
            next: () => {
                this.successMessage = 'Role updated successfully!';
                this.loadUsers();
                setTimeout(() => this.successMessage = '', 3000);
            },
            error: () => {
                this.error = 'Failed to update role';
                setTimeout(() => this.error = '', 3000);
            }
        });
    }

    deleteUser(user: any) {
        if (confirm(`Are you sure you want to delete user "${user.username}"?`)) {
            this.adminService.deleteUser(user.id).subscribe({
                next: () => {
                    this.successMessage = 'User deleted successfully!';
                    this.loadUsers();
                    setTimeout(() => this.successMessage = '', 3000);
                },
                error: () => {
                    this.error = 'Failed to delete user';
                    setTimeout(() => this.error = '', 3000);
                }
            });
        }
    }
}
