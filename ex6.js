"use strict";
class Book1 {
    constructor(title, author) {
        this.title = title;
        this.author = author;
    }
    getInfo() {
        return `Tiêu đề: ${this.title}, Tác giả: ${this.author}`;
    }
}
class Library1 {
    constructor() {
        this.books = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    viewBooks() {
        this.books.forEach((book, index) => {
            console.log(`${index + 1}. ${book.getInfo()}`);
        });
    }
}
const booka = new Book1("Sách 1", "Tác giả 1");
const bookb = new Book1("Sách 2", "Tác giả 2");
const bookc = new Book1("Sách 3", "Tác giả 3");
const bookd = new Book1("Sách 4", "Tác giả 4");
const booke = new Book1("Sách 5", "Tác giả 5");
const myLibrary1 = new Library1();
myLibrary1.addBook(booka);
myLibrary1.addBook(bookb);
myLibrary1.addBook(bookc);
myLibrary1.addBook(bookd);
myLibrary1.addBook(booke);
myLibrary1.viewBooks();
