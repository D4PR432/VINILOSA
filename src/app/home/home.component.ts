//home.component.ts
import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, CardModule, ButtonModule, InputTextModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  isMobile = false;
  showMobileMenu = false;

  discos = [
    { nombre: 'Linkin Park', imagen: 'assets/vinilos/linkinpark.jpg' },
    { nombre: 'Sting', imagen: 'assets/vinilos/sting.jpg' },
    { nombre: 'Anime OST', imagen: 'assets/vinilos/anime.jpg' },
    { nombre: 'Rock Clásico', imagen: 'assets/vinilos/rock.jpg' }
  ];

  constructor() {
    this.checkScreenSize();
  }

  @HostListener('window:resize')
  checkScreenSize() {
    this.isMobile = window.innerWidth <= 768;
  }

  toggleMenu() {
    this.showMobileMenu = !this.showMobileMenu;
  }
}