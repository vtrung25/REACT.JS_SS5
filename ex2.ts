class Student {
    id: number;
    age: number;
    email: string;

    constructor(id: number, age: number, email: string) {
        this.id = id;
        this.age = age;
        this.email = email;
    }

    printInfo(): void {
        console.log(`ID: ${this.id}, Tuổi: ${this.age}, Email: ${this.email}`);
    }
}
const studentList: Student[] = [];

studentList.push(new Student(1, 18, "student1@example.com"));
studentList.push(new Student(2, 19, "student2@example.com"));
studentList.push(new Student(3, 20, "student3@example.com"));

for (const student of studentList) {
    student.printInfo();
}