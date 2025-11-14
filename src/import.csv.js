import { parse } from "csv-parse";
import fs from "fs";

// Função para ler o arquivo CSV e importar os dados e enviar para a API
async function importCSV() {

  //Lendo o arquivo CSV, um readStream para ler o arquivo
  const fileStream = fs.createReadStream('src/data.csv');

  //Configurando o parser para ler o CSV
  const parser = fileStream.pipe(parse({
    delimiter: ",",
    from_line: 2,
  }));

  //Lendo cada linha do CSV
  for await (const record of parser) {

    //Pegando os dados de cada linha e colocando em variáveis
    const [title, description] = record;

   //Enviando os dados para a API
    await fetch('http://localhost:3333/tasks',{
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({title, description})
    })

    //Log para confirmar que a task foi importada
    console.log(`Task "${title}" imported successfully.`);
  }


}

//Chamando a função para importar o CSV
importCSV();
