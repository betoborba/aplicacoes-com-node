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
        { id: "data", title: "DATA"}
    ]
});

class Person { // Define a classe Person
    constructor(name = "", number = "", email = "", data = "") {
        this.name = name;
        this.number = number;
        this.email = email;
        this.data = data;
    }

    async saveToCSV() { // Grava as informações de contato no CSV
        
        try {

            const {name, number, email, data} = this; // desestrutura as variaveis da instância person
            await csvWriter.writeRecords([{ name, number, email, data }]);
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
        { name: "email", description: "Contact Email"}
         
    ];

 
    const erro = []; // vetor com erros
    
    const responses = await prompt.get(questions); // faz perguntas ao usuário e coleta as respostas

    // Verifica se o campo do numero de telefone possui numero
    if (!responses.number.match(/^[0-9]{10,11}$/)) {
        erro.push("O telefone deve conter apenas números");
    }  
    // validação do email
    if (!responses.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/)){
        erro.push("E-mail precisa ter o formato contato@exemplo.com.br" );

    } 
    
    if (erro.length > 0) { // se houver erro maior que 0 no vetor 
        console.log(erro.join("\n")) // exibe o erro.

    } else { // se não obtém as informações e salva no CSV

    const data = new Date().toISOString(); // obtém o horário 
    const person = new Person(responses.name, responses.number, responses.email, data); // instancia um objeto person com as respostas coletas
    await person.saveToCSV();

    }

    const { again } = await prompt.get([
        { name: "again", description: "Continue? [y to continue]" },
    ]); // pergunta ao usuário se ele quer continuar

    if (again.toLocaleLowerCase() === "y") await startApp() // chama startapp recursivamente se o usuário escolhe continuar, caso contrario o programa é finalizado
}; 

startApp();
