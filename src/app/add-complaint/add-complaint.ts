import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-complaint',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-complaint.html',
  styleUrl: './add-complaint.css'
})
export class AddComplaintComponent {
  title = '';
  description = '';
  category = '';
  priority = '';

  addComplaint() {
    const complaints = JSON.parse(localStorage.getItem('complaints') || '[]');

    complaints.push({
      title: this.title,
      description: this.description,
      category: this.category,
      priority: this.priority
    });

    localStorage.setItem('complaints', JSON.stringify(complaints));

    alert('Complaint Added Successfully');

    this.title = '';
    this.description = '';
    this.category = '';
    this.priority = '';
  }
}