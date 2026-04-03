import { Component } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { combineLatest, map } from 'rxjs';
import { BookService } from '../../services/book';
import { TranslationService } from '../../services/translation';

@Component({
  selector: 'app-cart',
  imports: [AsyncPipe],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class CartComponent {
  cartBooks$ = combineLatest([this.bookService.getBooks(), this.bookService.getCart()]).pipe(map(([books,cart]) => cart.map(item => ({ book: books.find(b => b.id === item.bookId)!, quantity: item.quantity, subtotal: (books.find(b => b.id === item.bookId)?.price || 0) * item.quantity }))));
  totalItems$ = this.bookService.getCart().pipe(map(items => items.reduce((sum,i) => sum + i.quantity, 0)));
  totalPrice$ = this.cartBooks$.pipe(map(items => items.reduce((sum,i) => sum + i.subtotal, 0)));
  constructor(private bookService: BookService, public translation: TranslationService) {}
  increase(id:number){this.bookService.increaseQuantity(id)}
  decrease(id:number){this.bookService.decreaseQuantity(id)}
  remove(id:number){this.bookService.removeFromCart(id)}
  clearCart(){this.bookService.clearCart()}
}
