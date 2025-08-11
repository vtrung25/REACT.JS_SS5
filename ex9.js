"use strict";
class Book2 {
    constructor(id, title, author, year) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.year = year;
    }
    getId() {
        return this.id;
    }
    getTitle() {
        return this.title;
    }
    setTitle(title) {
        this.title = title;
    }
    getAuthor() {
        return this.author;
    }
    setAuthor(author) {
        this.author = author;
    }
    getYear() {
        return this.year;
    }
    setYear(year) {
        this.year = year;
    }
}
class Library2 {
    constructor() {
        this.books = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    viewBooks() {
        console.log("Danh sách sách trong thư viện:");
        this.books.forEach((book, index) => {
            console.log(`${index + 1}. ID: ${book.getId()} - ${book.getTitle()} - ${book.getAuthor()} - Năm: ${book.getYear()}`);
        });
    }
    updateBookById(id, newTitle, newAuthor, newYear) {
        let bookToUpdate = this.books.find(b => b.getId() === id);
        if (bookToUpdate) {
            bookToUpdate.setTitle(newTitle);
            bookToUpdate.setAuthor(newAuthor);
            bookToUpdate.setYear(newYear);
            console.log(`Cập nhật thông tin sách ID: ${id} thành công.`);
        }
        else {
            console.log(`Không tìm thấy sách với ID: ${id}.`);
        }
    }
    deleteBookById(id) {
        let initialLength = this.books.length;
        this.books = this.books.filter(b => b.getId() !== id);
        if (this.books.length < initialLength) {
            console.log(`Xóa sách với ID: ${id} thành công.`);
        }
        else {
            console.log(`Không tìm thấy sách với ID: ${id} để xóa.`);
        }
    }
    searchBooksByName(searchTitle) {
        let foundBooks = this.books.filter(book => book.getTitle().toLowerCase().includes(searchTitle.toLowerCase()));
        if (foundBooks.length > 0) {
            console.log(`Các quyển sách tìm thấy với tên "${searchTitle}":`);
            foundBooks.forEach(book => {
                console.log(`- ID: ${book.getId()} - ${book.getTitle()} - ${book.getAuthor()} - Năm: ${book.getYear()}`);
            });
        }
        else {
            console.log(`Không tìm thấy quyển sách nào với tên "${searchTitle}".`);
        }
    }
}
let book1_2 = new Book2(1, "Sách 1", "Tác giả 1", 2021);
let book2_2 = new Book2(2, "Sách 2", "Tác giả 2", 2020);
let book3_2 = new Book2(3, "Sách 3", "Tác giả 3", 2022);
let library_2 = new Library2();
library_2.addBook(book1_2);
library_2.addBook(book2_2);
library_2.addBook(book3_2);
library_2.viewBooks();
library_2.updateBookById(1, "Sách 1 - Cập nhật", "Tác giả 1 - Cập nhật", 2023);
library_2.deleteBookById(2);
library_2.viewBooks();
library_2.searchBooksByName("Sách 1");
library_2.searchBooksByName("Sách 4");
