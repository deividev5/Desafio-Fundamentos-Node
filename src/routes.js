import {Database} from './database.js'
import { randomUUID } from 'crypto';
import { buildRoutePath } from './utils/build-route-path.js';


const database = new Database();


export const routes = [
    //Metódo GET para listar os usuários
    //passando o nome da tebela e o filtro de busca para trazer todos os dados ou dados específicos
    {
    method: 'GET',
    path: buildRoutePath('/tasks'),
    handler: (req,res) => {

        const {search}  = req.query

      const users = database.select('tasks', search ? {
        title: search,
        description: search
      } : null)

      

      return res.end(JSON.stringify(users))
    }

    },


    //Metodo POST para criar uma nova task
    //Enviamos os dados do body e outros para o banco de dados informado
    {
    method: 'POST',
    path: buildRoutePath('/tasks'),
    handler: (req,res) => {
    const {title, description} = req.body

    if(!title || !description){
        return res.writeHead(400).end('Título e descrição são obrigatórios')
    }

    const task = {id: randomUUID(), title, description, createdAt: new Date(), updated_at: new Date(), completed_at: 'Não completa' }

    database.insert('tasks', task)

    return res.writeHead(201).end()
    },

    },


    //Método para deletar uma task
    //Pegamos o id e o dado com esse id na tabela
    {
        method: 'DELETE',
        path:buildRoutePath('/tasks/:id'),
        handler: (req,res) => {

            try{

            const {id} = req.params

            database.delete('tasks', id)
            return res.writeHead(204).end()

            }catch(error){

            }

            //Caso tenha algum erro ele retorna 404
           return res.writeHead(404).end('ID inválido')
        }
    },

    //Metódo para atualizar uma task
    //Pegamos o id da task e os dados do body
    //depois atualizamos a task com os novos ddaos
    {
    method: 'PUT',
    path: buildRoutePath('/tasks/:id'),
    handler: (req,res) => {
    
    try {
    const {id} = req.params
    const {title, description} = req.body

    if(!title || !description){
        return res.writeHead(400).end('Título e descrição são obrigatórios')
    }

    database.update('tasks', id, {title,description,updated_at: new Date()})

    return res.writeHead(204).end()

    //Caso tenha algum erro ele retorna 404
    } catch (error) {

        return res.writeHead(404).end('ID inválido')

    }
    
    }
},



//Método para atualizar o status da task
//pegamos o id e atualizamos o status da task se ela existir
 {
    method: 'PATCH',
    path: buildRoutePath('/tasks/:id/completea'),
    handler: (req,res) => {
    
    try {
    const {id} = req.params

    database.patch('tasks', id)

    return res.writeHead(204).end()

    //Caso tenha algum erro ele retorna 404
    } catch (error) {

        return res.writeHead(404).end('ID inválido')

    }
    
    }
}
    
]