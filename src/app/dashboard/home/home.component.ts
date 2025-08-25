import { Component } from '@angular/core';
import { AuthService } from '../../auth/auth.service';
import { Router } from '@angular/router';
import { NgxEchartsModule } from 'ngx-echarts';
import { EChartsOption } from 'echarts';

@Component({
  selector: 'app-page',
  standalone: true,
  imports: [NgxEchartsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  lineChartOptions: EChartsOption = {
    xAxis: { type: 'category', data: ['Jan', 'Feb', 'Mar', 'Apr'] },
    yAxis: { type: 'value' },
    series: [{ data: [120, 200, 150, 80], type: 'line' }]
  };

  pieChartOptions: EChartsOption = {
    series: [
      {
        type: 'pie',
        data: [
          { value: 40, name: 'Mobile' },
          { value: 30, name: 'Desktop' },
          { value: 20, name: 'Tablet' }
        ]
      }
    ]
  };

  chartOptions: EChartsOption = {
    xAxis: { type: 'category', data: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'] },
    yAxis: { type: 'value' },
    series: [{ type: 'bar', data: [120,200,150,80,70,110,130] }]
  };

  constructor(
    private auth: AuthService,
    private router: Router
  ) 
    {
      
    }

  goToUser() {
    this.router.navigate(['/users']);
  }

  logout() {
    this.auth.logout();
  }

}
