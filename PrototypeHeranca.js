function Veiculo(marca, modelo, ano) {
    this.marca = marca;
    this.modelo = modelo;
    this.ano = ano;
}
Veiculo.prototype.calcularIdade = function() {
    const anoHoje = new Date();
    return anoHoje.getFullYear() - this.ano;
}

function Carro(marca, modelo, ano, motor, portas) {
    Veiculo.call(this, marca, modelo, ano);
    this.motor = motor;
    this.portas = portas;
}
Carro.prototype = Object.create(Veiculo.prototype);
Carro.prototype.constructor = Carro;

function Moto(marca, modelo, ano, cilindradas) {
    Veiculo.call(this, marca, modelo, ano);
    this.cilindradas = cilindradas;
}
Moto.prototype = Object.create(Veiculo.prototype);
Moto.prototype.constructor = Moto;

function Aviao(marca, modelo, ano, passageiros) {
    Veiculo.call(this, marca, modelo, ano);
    this.passageiros = passageiros;
}
Aviao.prototype = Object.create(Veiculo.prototype);
Aviao.prototype.constructor = Aviao;

function Barco(marca, modelo, ano, capacidade) {
    Veiculo.call(this, marca, modelo, ano);
    this.capacidade = capacidade;
}
Barco.prototype = Object.create(Veiculo.prototype);
Barco.prototype.constructor = Barco;

const carro = new Carro("Toyota", "Corolla", 2020, "2.0", 4);
const moto = new Moto("Honda", "CB500", 2022, 500);
const aviao = new Aviao("Boeing", "737", 2015, 180);
const barco = new Barco("Azimut", "Grande", 2018, 10);

const veiculos = [];

veiculos.push(carro, moto, aviao, barco);

veiculos.forEach(v => console.log(v));
console.log(`\n`);
veiculos.forEach(v => console.log(v.marca + ` ` + v.modelo + ` tem: ` + v.calcularIdade() + ` Anos`));