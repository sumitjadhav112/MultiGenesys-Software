import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SidebarModule } from 'primeng/sidebar';
import { ButtonModule } from 'primeng/button';
import { RippleModule } from 'primeng/ripple';
import { MenuModule } from 'primeng/menu';
import { AvatarModule } from 'primeng/avatar';
import { BadgeModule } from 'primeng/badge';
import { StyleClassModule } from 'primeng/styleclass';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    SidebarModule,
    ButtonModule,
    RippleModule,
    MenuModule,
    AvatarModule,
    BadgeModule,
    StyleClassModule
  ],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {
  sidebarVisible = signal(false);
  
  // User profile data
  userProfile = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    role: 'Administrator',
    avatar: 'https://primefaces.org/cdn/primeng/images/demo/avatar/amyelsner.png'
  };

  // Main navigation menu items
  menuItems: MenuItem[] = [
    {
      label: 'Dashboard',
      icon: 'pi pi-home',
      routerLink: '/dashboard'
    },
    {
      label: 'Projects',
      icon: 'pi pi-folder',
      items: [
        {
          label: 'All Projects',
          icon: 'pi pi-list',
          routerLink: '/projects'
        },
        {
          label: 'Create New',
          icon: 'pi pi-plus',
          routerLink: '/projects/create'
        },
        {
          separator: true
        },
        {
          label: 'Recent',
          icon: 'pi pi-clock',
          items: [
            {
              label: 'Project Alpha',
              icon: 'pi pi-file',
              routerLink: '/projects/alpha'
            },
            {
              label: 'Project Beta',
              icon: 'pi pi-file',
              routerLink: '/projects/beta'
            }
          ]
        }
      ]
    },
    {
      label: 'Team',
      icon: 'pi pi-users',
      items: [
        {
          label: 'Members',
          icon: 'pi pi-user',
          routerLink: '/team/members'
        },
        {
          label: 'Roles',
          icon: 'pi pi-shield',
          routerLink: '/team/roles'
        },
        {
          label: 'Permissions',
          icon: 'pi pi-key',
          routerLink: '/team/permissions'
        }
      ]
    },
    {
      label: 'Calendar',
      icon: 'pi pi-calendar',
      badge: '3',
      badgeClass: 'p-badge-danger',
      routerLink: '/calendar'
    },
    {
      label: 'Messages',
      icon: 'pi pi-comments',
      badge: '12',
      badgeClass: 'p-badge-warning',
      routerLink: '/messages'
    },
    {
      label: 'Settings',
      icon: 'pi pi-cog',
      items: [
        {
          label: 'General',
          icon: 'pi pi-sliders-h',
          routerLink: '/settings/general'
        },
        {
          label: 'Security',
          icon: 'pi pi-lock',
          routerLink: '/settings/security'
        },
        {
          label: 'Notifications',
          icon: 'pi pi-bell',
          routerLink: '/settings/notifications'
        },
        {
          separator: true
        },
        {
          label: 'Advanced',
          icon: 'pi pi-wrench',
          items: [
            {
              label: 'API Keys',
              icon: 'pi pi-key',
              routerLink: '/settings/api-keys'
            },
            {
              label: 'Integrations',
              icon: 'pi pi-plug',
              routerLink: '/settings/integrations'
            }
          ]
        }
      ]
    },
    {
      label: 'Help & Support',
      icon: 'pi pi-question-circle',
      items: [
        {
          label: 'Documentation',
          icon: 'pi pi-book',
          url: 'https://docs.example.com',
          target: '_blank'
        },
        {
          label: 'Contact Support',
          icon: 'pi pi-envelope',
          routerLink: '/support'
        }
      ]
    }
  ];

  // User profile menu items
  profileMenuItems: MenuItem[] = [
    {
      label: 'Profile',
      icon: 'pi pi-user'
    },
    {
      label: 'Settings',
      icon: 'pi pi-cog'
    },
    {
      separator: true
    },
    {
      label: 'Logout',
      icon: 'pi pi-sign-out'
    }
  ];

  toggleSidebar() {
    this.sidebarVisible.set(!this.sidebarVisible());
  }

  toggleSubmenu(event: Event) {
    const target = event.currentTarget as HTMLElement;
    const menuItem = target.closest('.menu-item');
    
    if (menuItem) {
      const isOpen = menuItem.classList.contains('open');
      
      // Close other submenus at the same level
      const siblings = menuItem.parentElement?.children;
      if (siblings) {
        Array.from(siblings).forEach(sibling => {
          if (sibling !== menuItem && sibling.classList.contains('menu-item')) {
            sibling.classList.remove('open');
          }
        });
      }
      
      // Toggle current submenu
      if (isOpen) {
        menuItem.classList.remove('open');
      } else {
        menuItem.classList.add('open');
      }
    }
  }

  handleProfileAction(item: MenuItem) {
    if (item.label === 'Logout') {
      // Handle logout
      console.log('Logging out...');
      this.sidebarVisible.set(false);
    } else if (item.label === 'Profile') {
      // Navigate to profile
      console.log('Navigate to profile...');
      this.sidebarVisible.set(false);
    } else if (item.label === 'Settings') {
      // Navigate to settings
      console.log('Navigate to settings...');
      this.sidebarVisible.set(false);
    }
  }
}