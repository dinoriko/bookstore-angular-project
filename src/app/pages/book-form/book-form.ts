import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { BookService } from '../../services/book';

@Component({
  selector: 'app-book-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './book-form.html',
  styleUrl: './book-form.css'
})
export class BookFormComponent {
  isEditMode = false;
  editingBookId: number | null = null;

  bookForm = this.fb.group({
    titleEn: ['', [Validators.required, Validators.minLength(2)]],
    titleUk: ['', [Validators.required, Validators.minLength(2)]],
    author: ['', [Validators.required]],
    genre: ['Programming', [Validators.required]],
    price: [0, [Validators.required, Validators.min(1)]],
    rating: [4.5, [Validators.required, Validators.min(0), Validators.max(5)]],
    pages: [1, [Validators.required, Validators.min(1)]],
    stock: [1, [Validators.required, Validators.min(0)]],
    image: ['', [Validators.required]],
    descriptionEn: ['', [Validators.required, Validators.minLength(10)]],
    descriptionUk: ['', [Validators.required, Validators.minLength(10)]]
  });

  constructor(
    private fb: FormBuilder,
    private bookService: BookService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    const idParam = this.route.snapshot.paramMap.get('id');

    if (idParam) {
      this.isEditMode = true;
      this.editingBookId = Number(idParam);

      this.bookService.getBookById(this.editingBookId).subscribe(book => {
        if (!book) return;

        this.bookForm.patchValue({
          titleEn: book.title.en,
          titleUk: book.title.uk,
          author: book.author,
          genre: book.genre,
          price: book.price,
          rating: book.rating,
          pages: book.pages,
          stock: book.stock,
          image: book.image,
          descriptionEn: book.description.en,
          descriptionUk: book.description.uk
        });
      });
    }
  }

  onSubmit(): void {
    if (this.bookForm.invalid) {
      this.bookForm.markAllAsTouched();
      return;
    }

    const value = this.bookForm.getRawValue();

    const book = {
      id: this.editingBookId ?? 0,
      title: {
        en: value.titleEn ?? '',
        uk: value.titleUk ?? ''
      },
      author: value.author ?? '',
      genre: (value.genre ?? 'Programming') as any,
      price: Number(value.price ?? 0),
      rating: Number(value.rating ?? 4.5),
      pages: Number(value.pages ?? 1),
      stock: Number(value.stock ?? 0),
      image: value.image ?? '',
      description: {
        en: value.descriptionEn ?? '',
        uk: value.descriptionUk ?? ''
      },
      featured: false
    };

    if (this.isEditMode) {
      this.bookService.updateBook(book);
    } else {
      this.bookService.addBook(book);
    }

    this.router.navigate(['/catalog']);
  }
}