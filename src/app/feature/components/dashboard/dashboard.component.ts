import { Component, ElementRef, OnInit, AfterViewInit, ViewChild } from '@angular/core';
import { CardModule } from 'primeng/card';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, CardModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {

  stats = {
    totalExams: 42,
    totalAttempts: 268,
    avgScore: 87.3,
    improvement: 12
  };

  ngOnInit() {}


}
