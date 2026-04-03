import { Injectable, signal } from '@angular/core';
import { Genre } from '../models/book.model';

export type Language = 'en' | 'uk';

type TranslationDictionary = {
  brandTitle: string;
  brandSubtitle: string;

  home: string;
  catalog: string;
  favorites: string;
  cart: string;
  login: string;
  register: string;
  addBook: string;

  featuredBooks: string;
  featuredText: string;

  heroTag: string;
  heroTitle: string;
  heroText: string;
  browseBooks: string;
  openCart: string;

  catalogTitle: string;
  catalogText: string;
  searchPlaceholder: string;
  allGenres: string;

  details: string;
  addFavorite: string;
  removeFavorite: string;
  addToCart: string;
  addOneMore: string;
  removeFromCart: string;
  backToCatalog: string;

  author: string;
  genre: string;
  pages: string;
  price: string;
  stock: string;
  inStock: string;
  onlyLeft: string;
  outOfStock: string;

  favoritesTitle: string;
  favoritesText: string;
  noFavorites: string;
  noFavoritesText: string;

  noItems: string;
  noItemsText: string;

  cartTitle: string;
  cartText: string;
  emptyCart: string;
  emptyCartText: string;
  quantity: string;
  totalItems: string;
  totalPrice: string;
  clearCart: string;
  continueShopping: string;

  loginTitle: string;
  registerTitle: string;
  name: string;
  email: string;
  password: string;
  loginFailed: string;
  registerFailed: string;

  editBook: string;
  createBook: string;
  save: string;
  saveChanges: string;

  requiredField: string;
  minLength: string;

  programming: string;
  design: string;
  business: string;
  fiction: string;
  selfDevelopment: string;
};

@Injectable({
  providedIn: 'root'
})
export class TranslationService {
  private readonly storageKey = 'bookstore-language';

  readonly language = signal<Language>(
    (localStorage.getItem(this.storageKey) as Language) || 'en'
  );

  readonly translations: Record<Language, TranslationDictionary> = {
    en: {
      brandTitle: 'Book Store',
      brandSubtitle: 'Angular SPA Project',

      home: 'Home',
      catalog: 'Catalog',
      favorites: 'Favorites',
      cart: 'Cart',
      login: 'Login',
      register: 'Register',
      addBook: 'Add Book',

      featuredBooks: 'Featured Books',
      featuredText: 'Popular books for students and developers.',

      heroTag: 'Modern Online Bookstore',
      heroTitle: 'Discover books for learning, work, and inspiration',
      heroText:
        'Browse a curated collection of books, save favorites, add products to cart, and manage your bookstore with Angular.',
      browseBooks: 'Browse Books',
      openCart: 'Open Cart',

      catalogTitle: 'Catalog',
      catalogText: 'Search, filter, and sort books by genre.',
      searchPlaceholder: 'Search by title, author, or genre...',
      allGenres: 'All genres',

      details: 'Details',
      addFavorite: 'Add Favorite',
      removeFavorite: 'Remove Favorite',
      addToCart: 'Add to Cart',
      addOneMore: 'Add One More',
      removeFromCart: 'Remove from Cart',
      backToCatalog: '← Back to Catalog',

      author: 'Author',
      genre: 'Genre',
      pages: 'pages',
      price: 'Price',
      stock: 'Stock',
      inStock: 'In stock',
      onlyLeft: 'Only left',
      outOfStock: 'Out of stock',

      favoritesTitle: 'Favorites',
      favoritesText: 'Your saved books.',
      noFavorites: 'No favorites yet',
      noFavoritesText: 'Add some books to your favorites list.',

      noItems: 'No books found',
      noItemsText: 'Try another search or genre.',

      cartTitle: 'Shopping Cart',
      cartText: 'Books you want to buy.',
      emptyCart: 'Your cart is empty',
      emptyCartText: 'Add some books from the catalog.',
      quantity: 'Quantity',
      totalItems: 'Total items',
      totalPrice: 'Total price',
      clearCart: 'Clear Cart',
      continueShopping: 'Continue Shopping',

      loginTitle: 'Login',
      registerTitle: 'Register',
      name: 'Name',
      email: 'Email',
      password: 'Password',
      loginFailed: 'Login failed',
      registerFailed: 'Registration failed',

      editBook: 'Edit Book',
      createBook: 'Create Book',
      save: 'Save',
      saveChanges: 'Save Changes',

      requiredField: 'This field is required',
      minLength: 'Minimum length not reached',

      programming: 'Programming',
      design: 'Design',
      business: 'Business',
      fiction: 'Fiction',
      selfDevelopment: 'Self-development'
    },
    uk: {
      brandTitle: 'Книжковий магазин',
      brandSubtitle: 'Angular SPA проєкт',

      home: 'Головна',
      catalog: 'Каталог',
      favorites: 'Обране',
      cart: 'Кошик',
      login: 'Увійти',
      register: 'Реєстрація',
      addBook: 'Додати книгу',

      featuredBooks: 'Рекомендовані книги',
      featuredText: 'Популярні книги для студентів і розробників.',

      heroTag: 'Сучасний онлайн-магазин книг',
      heroTitle: 'Знаходь книги для навчання, роботи та натхнення',
      heroText:
        'Переглядай добірку книг, зберігай обране, додавай товари в кошик і керуй магазином через Angular.',
      browseBooks: 'Переглянути книги',
      openCart: 'Відкрити кошик',

      catalogTitle: 'Каталог',
      catalogText: 'Пошук, фільтрація та сортування книг за жанром.',
      searchPlaceholder: 'Пошук за назвою, автором або жанром...',
      allGenres: 'Усі жанри',

      details: 'Деталі',
      addFavorite: 'Додати в обране',
      removeFavorite: 'Прибрати з обраного',
      addToCart: 'Додати в кошик',
      addOneMore: 'Додати ще',
      removeFromCart: 'Прибрати з кошика',
      backToCatalog: '← Назад до каталогу',

      author: 'Автор',
      genre: 'Жанр',
      pages: 'стор.',
      price: 'Ціна',
      stock: 'Наявність',
      inStock: 'Є в наявності',
      onlyLeft: 'Залишилось',
      outOfStock: 'Немає в наявності',

      favoritesTitle: 'Обране',
      favoritesText: 'Твої збережені книги.',
      noFavorites: 'Обраного ще немає',
      noFavoritesText: 'Додай кілька книг у список обраного.',

      noItems: 'Книг не знайдено',
      noItemsText: 'Спробуй інший пошук або жанр.',

      cartTitle: 'Кошик',
      cartText: 'Книги, які ти хочеш купити.',
      emptyCart: 'Твій кошик порожній',
      emptyCartText: 'Додай кілька книг із каталогу.',
      quantity: 'Кількість',
      totalItems: 'Загальна кількість',
      totalPrice: 'Загальна сума',
      clearCart: 'Очистити кошик',
      continueShopping: 'Продовжити покупки',

      loginTitle: 'Логін',
      registerTitle: 'Реєстрація',
      name: 'Ім’я',
      email: 'Електронна пошта',
      password: 'Пароль',
      loginFailed: 'Не вдалося увійти',
      registerFailed: 'Не вдалося зареєструватися',

      editBook: 'Редагувати книгу',
      createBook: 'Створити книгу',
      save: 'Зберегти',
      saveChanges: 'Зберегти зміни',

      requiredField: 'Поле обов’язкове',
      minLength: 'Замала довжина',

      programming: 'Програмування',
      design: 'Дизайн',
      business: 'Бізнес',
      fiction: 'Художня література',
      selfDevelopment: 'Саморозвиток'
    }
  };

  setLanguage(language: Language): void {
    this.language.set(language);
    localStorage.setItem(this.storageKey, language);
  }

  t(): TranslationDictionary {
    return this.translations[this.language()];
  }

  genreLabel(genre: Genre): string {
    const t = this.t();

    switch (genre) {
      case 'Programming':
        return t.programming;
      case 'Design':
        return t.design;
      case 'Business':
        return t.business;
      case 'Fiction':
        return t.fiction;
      case 'Self-development':
        return t.selfDevelopment;
      default:
        return genre;
    }
  }
}