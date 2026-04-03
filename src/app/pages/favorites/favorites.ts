import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BookService } from '../../services/book';
import { TranslationService } from '../../services/translation';
import { BookItem } from '../../models/book.model';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './favorites.html',
  styleUrl: './favorites.css'
})
export class FavoritesComponent {
  favoriteBooks: BookItem[] = [];

  constructor(
    private bookService: BookService,
    public translation: TranslationService
  ) {
    this.loadFavorites();
  }

  loadFavorites(): void {
    this.bookService.getBooks().subscribe(books => {
      this.bookService.getFavorites().subscribe(favorites => {
        this.favoriteBooks = books.filter(book => favorites.includes(book.id));
      });
    });
  }

  removeFromFavorites(bookId: number): void {
    this.bookService.toggleFavorite(bookId);
  }

  addToCart(bookId: number): void {
    this.bookService.addToCart(bookId);
  }
}