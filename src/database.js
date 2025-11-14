import { error } from 'node:console'
import fs from 'node:fs/promises'

//Caminho completo do arquivo que vai amazenar os dados do banco
const databasePath = new URL('../db.json', import.meta.url)


export class Database {

    #database = {}

    //Lê o arquivo e transforma em objeto e salva os dados
    //se não existir o arquivo ele o cria 
    constructor(){
        fs.readFile(databasePath, 'utf8')
        .then((data) => {
            this.#database = JSON.parse(data)
        }).catch(() => {
            this.#persist()
        })
    }

    //tranforma o JSON em objeto e salva os dados no arquivo db.json
    #persist(){
        fs.writeFile(databasePath, JSON.stringify(this.#database))
    }

    //Método para retornar os dados
    select(table, search) {
        //acessa a tabela do banco
        let data = this.#database[table] ?? []

        //Filtra o retorno dos dados 
      if (search) {
      data = data.filter(row => {
        return Object.entries(search).some(([key, value]) => {
          return row[key].toLowerCase().includes(value.toLowerCase())
        })
      })
    }

        //retorna o dados da tabela acessada
        return  data
    }


    //Método para inserir um dado 
    insert(table,data){

        //se existir a tabela informada adiciona os dados
        if (Array.isArray(this.#database[table])){
            this.#database[table].push(data)
            //se não existir, cria a tabela e adiciona os primeiros dados
        } else {
            this.#database[table] = [data]
        }

        //Salva os dados no arquivo 
        this.#persist()

        //retorna os dados inseridos
        return data;
    }


    //Método para deletar um dado
    delete(table,id) {

        //Verifica se existir o dado na tabela com esse id
        const rowIndex = this.#database[table].findIndex(row => row.id === id)

        //Se existir ele deleta e atualiza no banco de dados
        if(rowIndex > -1){
            this.#database[table].splice(rowIndex, 1)
            this.#persist()

        //Caso não exista ele lança um erro
        }else{
            throw new Error()
        }
        
    }


    //Método para atualizar dados
    update(table,id,data){

        //Verifica se existir os dados na tabela com esse id
        const rowIndex = this.#database[table].findIndex(row => row.id === id)

        //Se existir ele atualiza os dados do id informado com os novos dados
        //Mesclamos os dados antigos com os novos para que só seja atualizado só os dados que foram passados
        if(rowIndex > -1){
            this.#database[table][rowIndex] = {
                ...this.#database[table][rowIndex],
                ...data,
                id

             }

            this.#persist()
            
     //Caso não exista ele lança um erro
    } else{
        throw new Error()
    }

}

//Método para nudar o status

patch(table,id){
    const row = this.#database[table].find(row => row.id === id)

    if(row){
   row.completed_at = (row.completed_at === 'Completa') ? 'Não completa' : 'Completa'

    this.#persist()

    }else{
        throw new Error()
    }
    
}
    




}