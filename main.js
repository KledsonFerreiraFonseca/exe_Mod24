//função construtora para criar objetos do tipo Programador
function Funcionaria(nome, cargo) {
    this.nome = nome;//atributos dentro da função construtora
    this.cargo = cargo;//atributos dentro da função construtora
}

function Programador(nome, linguagem, salario, experiencia) {
    Funcionaria.call(this, nome, "Programador");//chamando a função construtora Funcionaria para herdar os atributos nome e area
    this.linguagem = linguagem;//atributos dentro da função construtora
    this.salario = salario;//atributos dentro da função construtora
    this.experiencia = experiencia;//atributos dentro da função construtora
}

function Gerente(nome, setor, salario, experiencia){
        Funcionaria.call(this, nome, "Gerente");//chamando a função construtora Funcionaria para herdar os atributos nome e area
        this.setor = setor;//atributos dentro da função construtora
        this.salario = salario;//atributos dentro da função construtora
        this.experiencia = experiencia;//atributos dentro da função construtora
}
//criando objetos do tipo Programador usando a função construtora
const gerente1 = new Gerente("João", "Tecnologia", 10000, "senior");
const programador1 = new Programador("Maria", "Python", 6000, "pleno");
const programador2 = new Programador("Carlos", "Java", 3500, "junior");

//exibindo os objetos criados
console.log(gerente1);
console.log(programador1);
console.log(programador2);
