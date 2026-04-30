import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-complaint-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './complaint-list.html',
  styleUrl: './complaint-list.css'
})
export class ComplaintListComponent implements OnInit {
  complaints: any[] = [];

  ngOnInit() {
    this.complaints = JSON.parse(localStorage.getItem('complaints') || '[]');
  }

  deleteComplaint(index: number) {
    this.complaints.splice(index, 1);
    localStorage.setItem('complaints', JSON.stringify(this.complaints));
  }
}