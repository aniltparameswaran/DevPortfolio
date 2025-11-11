import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: false,
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {

  about = {
    title: 'About',
    shortDescription: `I’m a passionate and dedicated Software Developer who loves turning ideas
    into functional, high-quality applications. With a focus on clean code,
    modern design, and problem-solving, I strive to build solutions that make
    technology simple and effective.`,

    profileImage: 'assets/img/about.jpg',

    roleTitle: 'Full Stack Developer',
    roleDescription: `I’m a dedicated Full Stack Developer with a passion for creating
    efficient, user-focused, and scalable web applications. I enjoy
    transforming complex ideas into seamless digital experiences using
    modern technologies.`,

    birthday: new Date('1999-11-24'),
    website: 'https://aniltparameswaran.com',
    phone: '+91 8606124564',
    city: 'Palakkad, Kerala, India',
    degree: 'Master',
    email: 'aniltparameswaran24@gmail.com',
    freelance: 'Available',

    additionalInfo: `I am a creative problem-solver who enjoys exploring new technologies and 
    pushing boundaries to deliver robust and innovative software solutions.`
  };
  birthday: Date = new Date('1999-11-24');
  age!: number;

  ngOnInit(): void {
    this.calculateAge();
  }

  calculateAge(): void {
    const today = new Date();
    let age = today.getFullYear() - this.birthday.getFullYear();
    const monthDiff = today.getMonth() - this.birthday.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < this.birthday.getDate())) {
      age--;
    }

    this.age = age;
  }
}
