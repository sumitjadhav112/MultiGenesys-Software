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
        // #region agent log
        fetch('http://127.0.0.1:7785/ingest/76cd5e0c-b1ea-4f90-a8dc-ea4f95aa013a',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'431a1a'},body:JSON.stringify({sessionId:'431a1a',runId:'initial',hypothesisId:'H1',location:'app.component.ts:showDialog',message:'showDialog invoked',data:{visibleBefore:this.visible},timestamp:Date.now()})}).catch(()=>{});
        // #endregion
        this.visible = false;
    }

    constructor(private messageService: MessageService) {}

    show() {
        this.messageService.add({ severity: 'info', summary: 'Info', detail: 'Message Content', life: 3000 });
    }
}
