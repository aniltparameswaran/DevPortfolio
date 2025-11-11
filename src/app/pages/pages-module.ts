import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { PortfolioDetails } from './portfolio-details/portfolio-details';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Resume } from './resume/resume';
import { Portfolio } from './portfolio/portfolio';
import { Skills } from './skills/skills';

const pageRoutes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'about', component: About },
  { path: 'contact', component: Contact },
  { path: 'resume', component: Resume },
  { path: 'portfolio', component: Portfolio },
  { path: 'skills', component: Skills },
];

@NgModule({
  declarations: [Home, PortfolioDetails, About, Contact, Resume, Portfolio, Skills], // if Home is NOT standalone
  imports: [
    CommonModule,
    RouterModule.forChild(pageRoutes),
  ],
})
export class PagesModule { }
