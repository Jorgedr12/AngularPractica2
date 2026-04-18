import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Tarjeta } from "./tarjeta/tarjeta";
import { Perfil } from './models/perfil';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Tarjeta, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
  miembros: Perfil[] = [
    { id: 1, nombre: 'Yorch Duarte', edad: 21, likes: 0, fotoUrl: 'assets/profile.jpg' },
    { id: 2, nombre: 'Jorge Duarte', edad: 18, likes: 0, fotoUrl: 'assets/profile.jpg' }
  ];

  protected readonly title = signal('mi-app');
}
