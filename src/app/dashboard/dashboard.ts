import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,  // <--- هذا السطر مهم جداً في الإصدار الجديد
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent {

  activeTasksCount: number = 3;
  doneTasksCount: number = 12;

  getTaskColor(): string {
    return this.activeTasksCount > 0 ? '#dc2626' : '#10b981';
  }
}
