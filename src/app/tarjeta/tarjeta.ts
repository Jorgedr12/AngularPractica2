import { Component, Input } from '@angular/core';
import { Perfil } from '../models/perfil';

@Component({
  selector: 'app-tarjeta',
  imports: [],
  templateUrl: './tarjeta.html',
  styleUrl: './tarjeta.css',
})
export class Tarjeta {

  @Input() info!: Perfil;

  ngOnInit() {
    const storedLikes = localStorage.getItem(`likes_${this.info.id}`);
    if (storedLikes) {
      this.info.likes = parseInt(storedLikes, 10);
    }
  }

  darLike(perfil: Perfil) {
    perfil.likes++;

    localStorage.setItem(`likes_${perfil.id}`, perfil.likes.toString());
  }
}
