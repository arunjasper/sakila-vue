import { inject, Injectable } from '@angular/core';
import type { IFilm } from '../models/film';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


export class FilmService {

  url: string = 'http://localhost:2400/films';
  http = inject(HttpClient);

  getAllFilms():Observable<IFilm[]> {
    return this.http.get<IFilm[]>(this.url);
  }
  
}
