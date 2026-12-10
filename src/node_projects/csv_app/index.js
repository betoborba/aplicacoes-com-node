
import { writeFileSync } from "fs"; // Importa a função writeFile do módulo fs
import { promisify } from "util"; // Importa a função do módulo util
import { appendFileSync } from "fs"; // Importa appendFile do módulo fs
import readline from "readline";

// Cria a interface readline
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

class Person { // Define a classe Person
    constructor(name = "", number = "", email = "") {
        this.name = name;
        this.number = number;
        this.email = email;
    }

    saveToCSV() { // Grava as informações de contato no CSV
        const content = `${this.name}, ${this.number}, ${this.email} \n`;

        try {
            appendFileSync("./contact.csv", content);
            console.log(`${this.name} Saved!`);
        } catch (erro) {
            console.log(erro);
        }
    }
}

const startApp = async () => { // Declara uma função assíncrona
    let shouldContinue = true;

    while (shouldContinue) {
        const name = await readLineAsync("Contact Name: ");
        const number = await readLineAsync("Contact Number: ");
        const email = await readLineAsync("Contact Email: ");

        const person = new Person(name, number, email);
        person.saveToCSV();

        const response = await readLineAsync("Continue? [y to continue]: ");
        shouldContinue = response.toLowerCase() === "y";
    }

    rl.close();
};

const readLineAsync = promisify(rl.question).bind(rl);

startApp();

(async () => {
    try {
        const name = await readLineAsync("Qual é o seu nome?");
        console.log(`Olá, ${name}!`);

    } catch (erro) {
        console.error("Error:", erro.message);
    } finally {
        rl.close();
    }
});

//const content = "teste conteúdo!";

//try {
//    writeFileSync("./teste.txt", content);
//    console.log(content);
//
//} catch (erro) {
//    console.log(erro);
//}
