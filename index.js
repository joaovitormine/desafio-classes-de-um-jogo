const input = require('readline-sync');

class heroesClass {
    constructor(name, age, type) {
        this.name = name;
        this.age = age;
        this.type = type;
    }

    
    heroData() {
        this.name = input.question("Digite o nome do seu Heroi: ");
        this.age = Number(input.question("Digite a idade do seu Heroi: "));
        this.type = input.question("Digite o tipo do seu Heroi: ").toLowerCase();
    }


    attack() {
        let attackType = "";

        if(this.type === "mago"){
            attackType = "magia"
        } else if(this.type === "guerreiro"){
            attackType = "espada"
        } else if(this.type === "monge"){
            attackType = "artes marciais"
        } else if(this.type === "ninja"){
            attackType = "shuriken"
        } else {
            attackType = "ataque desconhecido"
        }

        return console.log(`O Heroi '${this.name}' de idade ${this.age} e tipo ${this.type} atacou usando ${attackType}!`)
    }
}


let hero1 = new heroesClass();
hero1.heroData();
hero1.attack();


let hero2 = new heroesClass();
hero2.heroData();
hero2.attack();
