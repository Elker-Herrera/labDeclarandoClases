class Empleado{
    constructor(nombre, edad, salarioBase){
        this.nombre = nombre;
        this.edad = edad;
        this.salarioBase = salarioBase;
    }

    calcularSalario(){
        return this.salarioBase
    }
    
}

class Gerente extends Empleado{
    constructor(nombre, edad, salarioBase, bonificacion){
        super(nombre, edad, salarioBase)
        this.bonificacion = bonificacion

    }
    calcularSalario(){
        let salaraioExtra = this.salarioBase + this.bonificacion
        return salaraioExtra
    }

}

class Desarrollador extends Empleado{
    constructor(nombre, edad, salarioBase, lenguaje){
        super(nombre, edad,salarioBase)
        this.lenguaje = lenguaje

    }
    calcularSalario(){
        return this.salarioBase
    }

}


const empleado1 = new Empleado("Elker",23, 1000)
console.log("para", empleado1.nombre,"su salario es: ",empleado1.calcularSalario())

const gerente1 = new Gerente("pedro",23, 1000, 200)
console.log("para", gerente1.nombre,"su salario es: ",gerente1.calcularSalario())

const desarrollador1 = new Desarrollador("juan",23, 1000, "java")
console.log("para", desarrollador1.nombre, "su salario es: ",desarrollador1.calcularSalario())