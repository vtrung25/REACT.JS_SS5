class Rectangle {
    private width: number;
    private height: number;
    constructor(width: number, height:number) {
        this.width = width;
        this.height = height;
    }
    getWidth() {
        return this.width
    }
    setWidth(value : number) {
        this.width = value
    }
    getHeight() {
        return this.height
    }
    setHeight(value: number) {
        this.height = value
    }
    calculate_area(){
        return this.width * this.height
    }
    circumference(){
        return 2*(this.width + this.height)
    }
}
let a = new Rectangle(10, 20)
console.log(a.getWidth());
console.log(a.getHeight());
console.log(a.calculate_area());
console.log(a.circumference());
a.setHeight(5)
console.log(a.getHeight());
