class Book_1 {
    private id: number;
    private title: string;
    private author: string;
    constructor(id: number, title: string, author: string) {
        this.id = id;
        this.title = title;
        this.author = author;
    }
    public getId(): number {
        return this.id;
    }
    public getTitle(): string {
        return this.title;
    }
    public getAuthor(): string {
        return this.author;
    }
    public setTitle(title: string): void {
        this.title = title;
    }
    public setAuthor(author: string): void {
        this.author = author;
    }
}
class Library_1 {
    private books: Book_1[] = [];
    public addBook(book: Book_1): void {
        this.books.push(book);
    }
    public viewBooks(): void {
        console.log("Danh sách sách trong thư viện:");
        this.books.forEach((book, index) => {
            console.log(`${index + 1}. ID: ${book.getId()} - ${book.getTitle()} - ${book.getAuthor()}`);
        });
    }
    public updateBook_1(id: number, newTitle: string, newAuthor: string): void {
        let bookToUpdate = this.books.find(b => b.getId() === id);
        if (bookToUpdate) {
            bookToUpdate.setTitle(newTitle);
            bookToUpdate.setAuthor(newAuthor);
            console.log(`Cập nhật thông tin sách ID: ${id} thành công.`);
        } else {
            console.log(`Không tìm thấy sách với ID: ${id}.`);
        }
    }
    public searchBooksByName_1(searchTitle: string): void {
        let foundBooks = this.books.filter(book => book.getTitle().toLowerCase().includes(searchTitle.toLowerCase()));

        if (foundBooks.length > 0) {
            console.log(`Các quyển sách tìm thấy với tên "${searchTitle}":`);
            foundBooks.forEach(book => {
                console.log(`- ID: ${book.getId()} - ${book.getTitle()} - ${book.getAuthor()}`);
            });
        } else {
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