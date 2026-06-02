import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrl: './skills.css'
})
export class Skills {
  skills = [
    'Java',
    'OOP',
    'SQL',
    'Python',
    'Data Preprocessing',
    'Basic Machine Learning',
    'JavaScript',
    'Angular',
    'TypeScript',
    'HTML',
    'CSS'
  ];
}