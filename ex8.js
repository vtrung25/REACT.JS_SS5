"use strict";
class Book_1 {
    constructor(id, title, author) {
        this.id = id;
        this.title = title;
        this.author = author;
    }
    getId() {
        return this.id;
    }
    getTitle() {
        return this.title;
    }
    getAuthor() {
        return this.author;
    }
    setTitle(title) {
        this.title = title;
    }
    setAuthor(author) {
        this.author = author;
    }
}
class Library_1 {
    constructor() {
        this.books = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    viewBooks() {
        console.log("Danh sách sách trong thư viện:");
        this.books.forEach((book, index) => {
            console.log(`${index + 1}. ID: ${book.getId()} - ${book.getTitle()} - ${book.getAuthor()}`);
        });
    }
    updateBook_1(id, newTitle, newAuthor) {
        let bookToUpdate = this.books.find(b => b.getId() === id);
        if (bookToUpdate) {
            bookToUpdate.setTitle(newTitle);
            bookToUpdate.setAuthor(newAuthor);
            console.log(`Cập nhật thông tin sách ID: ${id} thành công.`);
        }
        else {
            console.log(`Không tìm thấy sách với ID: ${id}.`);
        }
    }
    searchBooksByName_1(searchTitle) {
        let foundBooks = this.books.filter(book => book.getTitle().toLowerCase().includes(searchTitle.toLowerCase()));
        if (foundBooks.length > 0) {
            console.log(`Các quyển sách tìm thấy với tên "${searchTitle}":`);
            foundBooks.forEach(book => {
                console.log(`- ID: ${book.getId()} - ${book.getTitle()} - ${book.getAuthor()}`);
            });
        }
        else {
            console.log(`Không tìm thấy quyển sách nào với tên "${searchTitle}".`);
        }
    }
}
let book_1 = new Book_1(1, "Sách 1", "Tác giả 1");
let book_2 = new Book_1(2, "Sách 2", "Tác giả 2");
let book_3 = new Book_1(3, "Sách 3", "Tác giả 3");
let book_4 = new Book_1(4, "Sách 4", "Tác giả 4");
let book_5 = new Book_1(5, "Sách 5", "Tác giả 5");
let library_1 = new Library_1();
library_1.addBook(book_1);
library_1.addBook(book_2);
library_1.addBook(book_3);
library_1.addBook(book_4);
library_1.addBook(book_5);
library_1.viewBooks();
library_1.searchBooksByName_1("Sách 3");
library_1.searchBooksByName_1("Sách 6");
