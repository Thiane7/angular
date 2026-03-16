import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AdminSidebarComponent } from './admin-sidebar.component';

@Component({
    selector: 'app-admin-layout',
    standalone: true,
    imports: [RouterModule, AdminSidebarComponent],
    template: `
        <div class="layout">
            <app-admin-sidebar></app-admin-sidebar>
            <div class="content">
                <router-outlet></router-outlet>
            </div>
        </div>
    `,
    styles: [`
        .layout {
            display: flex;
            min-height: 100vh;
        }
        
        .content {
            flex: 1;
            margin-left: 250px;
            padding: 20px;
            background: #f5f6fa;
            overflow-y: auto;
        }
    `]
})
export class AdminLayoutComponent { }
