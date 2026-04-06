import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { RippleModule } from 'primeng/ripple';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { SidebarComponent } from './feature/components/sidebar/sidebar.component';
import { DashboardComponent } from './feature/components/dashboard/dashboard.component';





@Component({
  selector: 'app-root',
  imports: [ButtonModule, RippleModule,DialogModule,
    InputTextModule,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    ToastModule ,
    SidebarComponent,
    DashboardComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'multi-genysys-task';

   visible: boolean = false;

    showDialog() {
        this.visible = true;
    }

    constructor(private messageService: MessageService) {}

    show() {
        this.messageService.add({ severity: 'info', summary: 'Info', detail: 'Message Content', life: 3000 });
    }
}
