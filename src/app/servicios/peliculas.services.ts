// Servicio para el manejo de las películas

import { Injectable } from '@angular/core';

export interface Pelicula {
  id: number; // Código
  titulo: string; // Título
  director: string; // Director
  anio: number; // Año
  genero: string; // Género
  sinopsis: string; // Resumen
  imagen?: string; // Imagen
}

@Injectable({
  providedIn: 'root' // Inyección de dependencias a nivel global
})
export class PeliculasService {
  private peliculas: Pelicula[] = [
    {
      id: 1,
      titulo: 'Los juegos del hambre: amanecer en la cosecha',
      director: 'Francis Lawrence',
      anio: 2026,
      genero: 'Ciencia Ficción',
      sinopsis: 'Sigue a un joven Haymitch Abernathy (16 años) del Distrito 12 durante los 50º Juegos del Hambre (el Segundo Vasallaje de los Veinticinco), ambientada 24 años antes de la historia de Katniss Everdeen.',
      imagen: 'https://pimcore-content.cinepolis.com/assets/Mexico/Tickets/Movies/LosJuegosDelHambreAmanecerEnLaCosecha/Es/720X1022_5.jpg'
    },
    {
      id: 2,
      titulo: 'Robot Salvaje',
      director: 'Chris Sanders',
      anio: 2024,
      genero: 'Animación / Aventura',
      sinopsis: 'Un robot llamado Roz naufraga en una isla deshabitada y debe aprender a adaptarse al entorno y cuidar a un ganso huérfano.',
      imagen: 'https://m.media-amazon.com/images/M/MV5BNTMwYzNhZTUtYWYyNy00NWVjLTg2NjItMzQ3YzlkYjM1NjQ4XkEyXkFqcGc@._V1_.jpg'
    },
    {
      id: 3,
      titulo: 'Interestelar',
      director: 'Christopher Nolan',
      anio: 2014,
      genero: 'Ciencia Ficción / Drama',
      sinopsis: 'Un grupo de exploradores viaja a través de un agujero de gusano en el espacio para asegurar la supervivencia de la humanidad.',
      imagen: 'https://m.media-amazon.com/images/M/MV5BYzdjMDAxZGItMjI2My00ODA1LTlkNzItOWFjMDU5ZDJlYWY3XkEyXkFqcGc@._V1_.jpg'
    }
  ];

  // Obtenemos el listado de películas
  getPeliculas(): Pelicula[] {
    return this.peliculas;
  }

  // Obtenemos una película basada en el código
  getPeliculaById(id: number): Pelicula | undefined {
    return this.peliculas.find(m => m.id === id);
  }

  // Agregamos una película al catálogo
  agregarPelicula(pelicula: Pelicula): void {
      this.peliculas.unshift(pelicula);
  }
  
}

