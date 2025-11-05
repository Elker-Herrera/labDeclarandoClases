class Animal {
    constructor(nombre, edad){
    this.nombre = nombre;
    this.edad = edad
    }

    emitirSonido(){
         console.log("Emite un sonido generico")
    }
}

class Perro extends Animal{
    constructor(nombre, edad){
        super(nombre, edad)
    }
    

    emitirSonido(){
         console.log("GUAU GUAU")
    }
}

class Gato extends Animal{
    constructor(nombre, edad){
        super(nombre, edad)
    }

    emitirSonido(){
         console.log("miau miau")
    }
}

const animalGenerico = new Animal("broco", 5)
animalGenerico.emitirSonido()

const perro1 = new Perro("roly", 2)
perro1.emitirSonido()

const gato1 = new Gato("juanito", 3)
gato1.emitirSonido()