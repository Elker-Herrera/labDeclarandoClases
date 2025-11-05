class Vehiculo{
    constructor(marca, modelo, año){
        this.marca = marca;
        this.modelo = modelo;
        this.año = año;
    }
    obtenerDetalles(){
        return `Marca: ${this.marca}, Modelo: ${this.modelo}, Año: ${this.año}`;
    }
}

class Moto extends Vehiculo{
    constructor(marca, modelo, año, cilindraje){
        super(marca, modelo,año);
        this.cilindraje = cilindraje;
    }
        obtenerDetalles(){
            return `${super.obtenerDetalles()}
            }, cilindraje: ${this.cilindraje}`
        }
    }

class coche extends Vehiculo{
    constructor(marca, modelo, año, numeroPuertas){
        super(marca, modelo,año);
        this.cilindraje = numeroPuertas;
    }
        obtenerDetalles(){
            return `${super.obtenerDetalles()}
            }, numeroPuertas: ${this.cilindraje}`
        }
    }

const vehiculo1 = new Vehiculo("Toyota", "Genérico", 2020);
console.log("Vehículo básico:");
console.log(vehiculo1.obtenerDetalles());

const coche1 = new coche("Toyota", "Corolla", 2023, 4);
console.log("\nCoche:");
console.log(coche1.obtenerDetalles());

// Crear una moto
const moto1 = new Moto("Honda", "CBR", 2022, 600);
console.log("\nMoto:");
console.log(moto1.obtenerDetalles());
