class Producto{
    constructor(nombre, precio, marca){
        this.nombre = nombre;
        this.precio = precio;
        this.marca = marca;
    }

    descripcion(){

    }
}

class Telefono extends Producto{
    constructor(nombre, precio, marca, almacenamiento, ram){
        super(nombre, precio, marca)
        this.almacenamiento = this.almacenamiento
        this.ram = ram 
        this.descripcion.push(nombre, precio, marca, almacenamiento, ram)
        return this.descripcion()
    }
}

class laptop extends Producto{
    constructor(nombre, precio, marca, procesador, pulgadas){
        super(nombre, precio, marca)
        this.procesador = procesador
        this.pulgadas = procesador 
        this.descripcion.push(nombre, precio, marca, procesador, pulgadas)
        return this.descripcion()
    }
}


const telefono1 = new Telefono("poco", 2000, "xiami", "5GB", "8 de ram")
console.log(telefono1.descripcion)