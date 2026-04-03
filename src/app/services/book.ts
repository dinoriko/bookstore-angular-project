import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, map } from 'rxjs';
import { BookItem, CartItem } from '../models/book.model';

@Injectable({providedIn:'root'})
export class BookService{
 private booksSubject=new BehaviorSubject<BookItem[]>([
  {id:1,title:{en:'Angular for Beginners',uk:'Angular для початківців'},author:'John Carter',genre:'Programming',price:49,rating:4.8,pages:420,stock:12,image:'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=1200&q=80',description:{en:'A practical guide to Angular fundamentals, components, templates, services, and application structure.',uk:'Практичний посібник з основ Angular, компонентів, шаблонів, сервісів і структури застосунку.'},featured:true},
  {id:2,title:{en:'Mastering TypeScript',uk:'Поглиблений TypeScript'},author:'Emily Stone',genre:'Programming',price:34,rating:4.7,pages:360,stock:7,image:'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',description:{en:'Learn TypeScript deeply through interfaces, generics, utility types, and real project examples.',uk:'Вивчай TypeScript глибше через інтерфейси, generics, utility types і реальні приклади.'},featured:true},
  {id:3,title:{en:'UI Design Principles',uk:'Принципи UI-дизайну'},author:'Anna Wilson',genre:'Design',price:31,rating:4.4,pages:240,stock:10,image:'https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1200&q=80',description:{en:'A clean introduction to visual hierarchy, spacing, typography, color, and interface consistency.',uk:'Зрозумілий вступ до візуальної ієрархії, відступів, типографіки, кольору та узгодженості інтерфейсу.'},featured:false},
  {id:4,title:{en:'Digital Product Strategy',uk:'Стратегія цифрового продукту'},author:'Olivia Moore',genre:'Business',price:28,rating:4.3,pages:290,stock:5,image:'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',description:{en:'Understand how digital products are researched, planned, improved, and managed over time.',uk:'Дізнайся, як цифрові продукти досліджуються, плануються, покращуються та розвиваються.'},featured:false},
  {id:5,title:{en:'Clean Code Essentials',uk:'Основи чистого коду'},author:'Robert Miles',genre:'Programming',price:26,rating:4.9,pages:300,stock:9,image:'https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=1200&q=80',description:{en:'Write readable, maintainable, and professional code for long-term software projects.',uk:'Пиши зрозумілий, підтримуваний і професійний код для довготривалих програмних проєктів.'},featured:true},
  {id:6,title:{en:'The Reader of Shadows',uk:'Читач тіней'},author:'Laura Bennett',genre:'Fiction',price:22,rating:4.5,pages:410,stock:14,image:'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1200&q=80',description:{en:'A mysterious fiction novel about memory, secrets, and the strange power of forgotten stories.',uk:'Містичний роман про пам’ять, таємниці та дивну силу забутих історій.'},featured:true}
 ]);
 private favoritesSubject=new BehaviorSubject<number[]>(JSON.parse(localStorage.getItem('bookstore-favorites')||'[]'));
 private cartSubject=new BehaviorSubject<CartItem[]>(JSON.parse(localStorage.getItem('bookstore-cart')||'[]'));
 getBooks():Observable<BookItem[]>{return this.booksSubject.asObservable()}
 getFeaturedBooks():Observable<BookItem[]>{return this.getBooks().pipe(map(b=>b.filter(x=>x.featured)))}
 getBookById(id:number):Observable<BookItem|undefined>{return this.getBooks().pipe(map(b=>b.find(x=>x.id===id)))}
 addBook(book:Omit<BookItem,'id'>){const books=this.booksSubject.value;const id=books.length?Math.max(...books.map(b=>b.id))+1:1;this.booksSubject.next([...books,{...book,id}])}
 updateBook(updated:BookItem){this.booksSubject.next(this.booksSubject.value.map(b=>b.id===updated.id?updated:b))}
 getFavorites(){return this.favoritesSubject.asObservable()}
 toggleFavorite(bookId:number){const c=this.favoritesSubject.value;const u=c.includes(bookId)?c.filter(id=>id!==bookId):[...c,bookId];this.favoritesSubject.next(u);localStorage.setItem('bookstore-favorites',JSON.stringify(u))}
 getCart(){return this.cartSubject.asObservable()}
 addToCart(bookId:number){const current=[...this.cartSubject.value];const item=current.find(i=>i.bookId===bookId);const book=this.booksSubject.value.find(b=>b.id===bookId);if(!book||book.stock<=0)return;if(item){if(item.quantity<book.stock)item.quantity+=1}else{current.push({bookId,quantity:1})}this.cartSubject.next(current);localStorage.setItem('bookstore-cart',JSON.stringify(current))}
 increaseQuantity(bookId:number){this.addToCart(bookId)}
 decreaseQuantity(bookId:number){let current=[...this.cartSubject.value];const item=current.find(i=>i.bookId===bookId);if(!item)return;if(item.quantity>1){item.quantity-=1}else{current=current.filter(i=>i.bookId!==bookId)}this.cartSubject.next(current);localStorage.setItem('bookstore-cart',JSON.stringify(current))}
 removeFromCart(bookId:number){const current=this.cartSubject.value.filter(i=>i.bookId!==bookId);this.cartSubject.next(current);localStorage.setItem('bookstore-cart',JSON.stringify(current))}
 clearCart(){this.cartSubject.next([]);localStorage.setItem('bookstore-cart','[]')}
}
