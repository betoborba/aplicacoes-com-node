import { createObjectCsvWriter } from "csv-writer"; // importa a função createObjectsWriter
import prompt from "prompt";

prompt.start();
prompt.message = "";

const csvWriter = createObjectCsvWriter({ // configura csvWriter para gravar em contacts.csv, anexar ao arquivo e incluir cabeçaçho
    path: "./contacts.csv",
    append: true,
    header: [
        { id: "name", title: "NAME" },
        { id: "number", title: "NUMBER" },
        { id: "email", title: "EMAIL" },
    ]
});

class Person { // Define a classe Person
    constructor(name = "", number = "", email = "") {
        this.name = name;
        this.number = number;
        this.email = email;
    }

    async saveToCSV() { // Grava as informações de contato no CSV
        
        try {

            const {name, number, email } = this; // desestrutura as variaveis da instância person
            await csvWriter.writeRecords([{ name, number, email }]);
            console.log(`${name} Saved!`);
        } catch (erro) {
            console.log(erro);
        }
    }
}

const startApp = async () => { // Define a função assincrona startApp para permitir o uso de await 
    const questions = [ // cria um array de perguntas para coletar as entradas
        { name: "name", description: "Contact Name" },
        { name: "number", description: "Contact Number"},
        { name: "email", description: "Contact Email"},
    ];

    const responses = await prompt.get(questions) // faz perguntas ao usuário e coleta as respostas
    const person = new Person(responses.name, responses.number, responses.email); // instancia um objeto person com as respostas coletas
    await person.saveToCSV();


    const { again } = await prompt.get([
        { name: "again", description: "Continue? [y to continue]" },
    ]); // pergunta ao usuário se ele quer continuar

    if (again.toLocaleLowerCase() === "y") await startApp() // chama startapp recursivamente se o usuário escolhe continuar, caso contrario o programa é finalizado
}; 

startApp();
