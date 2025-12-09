import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardComponent } from './dashboard/dashboard';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, DashboardComponent], // حذفنا RouterOutlet
  templateUrl: './app.html',
  styleUrl: './app.css'
})
// هنا كان التغيير: غيرنا الاسم من AppComponent إلى App
export class App {
  title = 'MyTaskApp';
}
