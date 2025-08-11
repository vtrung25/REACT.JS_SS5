class Book2 {
    private id: number;
    private title: string;
    private author: string;
    private year: number;
    constructor(id: number, title: string, author: string, year: number) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.year = year;
    }
    public getId(): number {
        return this.id;
    }
    public getTitle(): string {
        return this.title;
    }
    public setTitle(title: string): void {
        this.title = title;
    }
    public getAuthor(): string {
        return this.author;
    }
    public setAuthor(author: string): void {
        this.author = author;
    }
    public getYear(): number {
        return this.year;
    }
    public setYear(year: number): void {
        this.year = year;
    }
}
class Library2 {
    private books: Book2[] = [];

    public addBook(book: Book2): void {
        this.books.push(book);
    }
    public viewBooks(): void {
        console.log("Danh sách sách trong thư viện:");
        this.books.forEach((book, index) => {
            console.log(`${index + 1}. ID: ${book.getId()} - ${book.getTitle()} - ${book.getAuthor()} - Năm: ${book.getYear()}`);
        });
    }
    public updateBookById(id: number, newTitle: string, newAuthor: string, newYear: number): void {
        let bookToUpdate = this.books.find(b => b.getId() === id);
        if (bookToUpdate) {
            bookToUpdate.setTitle(newTitle);
            bookToUpdate.setAuthor(newAuthor);
            bookToUpdate.setYear(newYear);
            console.log(`Cập nhật thông tin sách ID: ${id} thành công.`);
        } else {
            console.log(`Không tìm thấy sách với ID: ${id}.`);
        }
    }
    public deleteBookById(id: number): void {
        let initialLength = this.books.length;
        this.books = this.books.filter(b => b.getId() !== id);
        if (this.books.length < initialLength) {
            console.log(`Xóa sách với ID: ${id} thành công.`);
        } else {
            console.log(`Không tìm thấy sách với ID: ${id} để xóa.`);
        }
    }
    public searchBooksByName(searchTitle: string): void {
        let foundBooks = this.books.filter(book => book.getTitle().toLowerCase().includes(searchTitle.toLowerCase()));
        if (foundBooks.length > 0) {
            console.log(`Các quyển sách tìm thấy với tên "${searchTitle}":`);
            foundBooks.forEach(book => {
                console.log(`- ID: ${book.getId()} - ${book.getTitle()} - ${book.getAuthor()} - Năm: ${book.getYear()}`);
            });
        } else {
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