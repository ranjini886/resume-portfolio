import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrl: './projects.css'
})
export class Projects {
  projects = [
    {
      title: 'Fraud Detection System',
      points: [
        'Built a fraud detection system using Python and SQL to analyze transaction data.',
        'Performed data preprocessing, feature engineering, and exploratory data analysis.',
        'Implemented Logistic Regression and Random Forest models.',
        'Achieved 94.2% accuracy with improved fraud classification performance.',
        'Visualized insights using Matplotlib.'
      ],
      tech: 'Python, Pandas, NumPy, Scikit-learn, SQL, Matplotlib'
    },
    {
      title: 'Lung Tumor Detection System',
      points: [
        'Developing a machine learning based system to detect lung tumors from medical imaging data.',
        'Performed image preprocessing, feature extraction, and data augmentation.',
        'Implemented CNN and SVM models to improve detection accuracy.',
        'Evaluated model performance using accuracy, precision, and recall.'
      ],
      tech: 'Python, NumPy, Pandas, OpenCV, Scikit-learn, TensorFlow/Keras'
    }
  ];
}