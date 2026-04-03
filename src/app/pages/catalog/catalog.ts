import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { BookService } from '../../services/book';
import { TranslationService } from '../../services/translation';
import { BookItem, Genre } from '../../models/book.model';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './catalog.html',
  styleUrl: './catalog.css'
})
export class CatalogComponent {
  books: BookItem[] = [];
  favoriteIds: number[] = [];
  cartIds: number[] = [];

  searchTerm = '';
  selectedGenre: 'All' | Genre = 'All';

  constructor(
    private bookService: BookService,
    public translation: TranslationService
  ) {
    this.bookService.getBooks().subscribe(data => {
      this.books = data;
    });

    this.bookService.getFavorites().subscribe(ids => {
      this.favoriteIds = ids;
    });

    this.bookService.getCart().subscribe(cart => {
      this.cartIds = cart.map(item => item.bookId);
    });
  }

  get filteredBooks(): BookItem[] {
    return this.books.filter(book => {
      const search = this.searchTerm.toLowerCase();

      const matchesSearch =
        book.title.en.toLowerCase().includes(search) ||
        book.title.uk.toLowerCase().includes(search) ||
        book.author.toLowerCase().includes(search) ||
        book.genre.toLowerCase().includes(search);

      const matchesGenre =
        this.selectedGenre === 'All' || book.genre === this.selectedGenre;

      return matchesSearch && matchesGenre;
    });
  }

  toggleFavorite(bookId: number): void {
    this.bookService.toggleFavorite(bookId);
  }

  addToCart(bookId: number): void {
    this.bookService.addToCart(bookId);
  }

  isFavorite(bookId: number): boolean {
    return this.favoriteIds.includes(bookId);
  }

  isInCart(bookId: number): boolean {
    return this.cartIds.includes(bookId);
  }
}