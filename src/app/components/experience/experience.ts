import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.html',
  styleUrl: './experience.css'
})
export class Experience {
  experiences = [
    {
      company: 'Sorim Technologies',
      role: 'Software Engineer Trainee',
      duration: 'Apr 2026 – Present',
      points: [
        'Trained in Core Java, Angular, TypeScript, HTML, and CSS.',
        'Assisted in developing and testing web application modules.',
        'Participated in debugging, code reviews, and application maintenance.',
        'Collaborated with team members to enhance software functionality and performance.'
      ]
    },
    {
      company: 'QSpiders',
      role: 'Trainee - Internship Placement Program',
      duration: 'Jan 2026 – Apr 2026',
      points: [
        'Completed intensive training in Java, SQL, and software development concepts.',
        'Developed programming and problem-solving skills through practical assignments.',
        'Participated in technical discussions and hands-on coding sessions.'
      ]
    },
    {
      company: 'Speculation Info Tech',
      role: 'Data Science Intern',
      duration: 'Jun 2025 – Jul 2025',
      points: [
        'Worked with real-world datasets using Python and SQL.',
        'Performed data preprocessing, analysis, and basic machine learning tasks.',
        'Gained experience in data-driven decision-making and analytical techniques.'
      ]
    }
  ];
}