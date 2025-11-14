import http from 'http'
import { json } from './middleware/json.js';
import { routes } from './routes.js';
import { extractQueryParams } from './utils/extract-query-params.js';


const server = http.createServer(async(req,res) => {

    //Pega o metodo e a url da requisição
    const {method, url} = req

    //Transforma os dados em JSON
    await json(req,res)


//Verifica se encontra alguma rota que seja igual a passada na requisição
//verifica se a URL atual combina com a RegEx da rota. Se combinar, ele pega a rota correspondente
   const route = routes.find(route => {
    return route.method === method && route.path.test(url);
   })

//extrai os valores reais dos parâmetros 
//se encontrar executa a rota
   if(route) {
   const routeParams = req.url.match(route.path)

   const {query, ...params} = routeParams.groups

   //passando os parametros 
   req.params = params

   //extrai o query params e tranforma em um objeto legivel 
   req.query = query ? extractQueryParams(query) : {}

   //retorna a rota com os dados manipulados
    return route.handler(req,res)

    
   }


  
//se não encontrar mostra o status 404
 return res.writeHead(404).end();
    
})

server.listen(3333)
console.log('Server Running at http://localhost:3333')

