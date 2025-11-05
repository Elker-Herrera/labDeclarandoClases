class Figura{
    constructor(color){
        this.color = color;
    }

    area(){
        return 
    }
 
}

class Rectangulo extends Figura{
    constructor(color, base, altura){
        super(color)
        this.base = base;
        this.altura = altura;
    }

    area(){
        let calculoArea = this.base * this.altura
        return calculoArea
    }
}

class Circulo extends Figura{
    constructor(color, radio){
        super(color)
        this.radio = radio;
    }
    area(){
        let radio2 = this.radio * 2
        let calculoRadio = 3.1416 * radio2
        return calculoRadio

    }
}


const figura1 = new Figura("rojo")
console.log(figura1.color)

const rectangulo1 = new Rectangulo("amarillo", 2, 2)
console.log(rectangulo1.area())

const circulo1 = new Circulo("azul", 4)
console.log(circulo1.area())