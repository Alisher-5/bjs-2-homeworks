function parseCount(value) {
    let valueParse = Number.parseFloat(value);
   
    if(Number.isNaN(valueParse) === true) {
        throw new Error('Невалидное значение');
    } else {
        return valueParse;
    }
}

function validateCount(value) {
    try {
        return parseCount(value);
    } catch (error){
        return error;
    }
}

class Triangle{
    constructor(a,b,c) {
        this.a = a;
        this.b = b;
        this.c = c;

        if (this.a + this.b <= this.c || this.a + this.c <= this.b || this.c + this.b <= this.a) {
            throw new Error('Треугольник с такими сторонами не существует');
        }
    }

    get perimeter() {
        return this.a + this.b + this.c;
    }

    get area() {
        let p = this.perimeter / 2;
        let s = Math.sqrt(p * (p - this.a) * (p - this.b) * (p - this.c));
        return Number(s.toFixed(3));
    }
}

function getTriangle(a,b,c) {
    try {
        const triangle = new Triangle(a, b, c);
        return triangle;
    } catch (error){
        return {
            get area(){
                return 'Ошибка! Треугольник не существует'
            },
            get perimeter(){
                return 'Ошибка! Треугольник не существует'
            } 
        }
    }
}