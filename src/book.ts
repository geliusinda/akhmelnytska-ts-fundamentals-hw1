import type { BookId, Genre, LoanStatus } from "./types";

type BookOptions = {
  id: BookId;
  title: string;
  author: string;
  year: number;
  genre: Genre;
};

export class Book {
  // Публічні властивості (описові поля)
  id: BookId;
  title: string;
  author: string;
  year: number;
  genre: Genre;

  // Приватні дані (стан)
  private status: LoanStatus = "available";
  private borrowedBy: string | null = null;

  constructor(opts: BookOptions) {
    this.id = opts.id;
    this.title = opts.title;
    this.author = opts.author;
    this.year = opts.year;
    this.genre = opts.genre;
  }

  getStatus(): LoanStatus {
    return this.status;
  }

  markBorrowed(personName: string): void {
    if (this.status === "borrowed") {
      // borrowedBy має бути у повідомленні
      throw new Error(`Already borrowed by ${this.borrowedBy}`);
    }
    this.status = "borrowed";
    this.borrowedBy = personName;
  }

  markReturned(): void {
    if (this.status === "available") {
      throw new Error("Already available");
    }
    this.status = "available";
    this.borrowedBy = null;
  }

  getInfo(): string {
    if (this.status === "available") {
      return `${this.title} — ${this.author} (${this.year}), ${this.genre} [Available]`;
    }
    return `${this.title} — ${this.author} (${this.year}), ${this.genre} [Borrowed by ${this.borrowedBy}]`;
  }
}
