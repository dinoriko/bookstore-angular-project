import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AsyncPipe } from '@angular/common';
import { switchMap } from 'rxjs';
import { BookService } from '../../services/book';
import { TranslationService } from '../../services/translation';

@Component({
  selector: 'app-book-details',
  imports: [RouterLink, AsyncPipe],
  templateUrl: './book-details.html',
  styleUrl: './book-details.css'
})
export class BookDetailsComponent {
  book$ = this.route.paramMap.pipe(switchMap(params => this.bookService.getBookById(Number(params.get('id')))));
  constructor(private route: ActivatedRoute, private bookService: BookService, public translation: TranslationService) {}
  addToCart(id:number){this.bookService.addToCart(id)}
  toggleFavorite(id:number){this.bookService.toggleFavorite(id)}
}
