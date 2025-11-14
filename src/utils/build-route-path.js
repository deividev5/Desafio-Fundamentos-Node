export function buildRoutePath(path) {

    //serve para encontrar o parâmetro ":id" no caminho
    const routeParamsRegex = /:([a-zA-Z]+)/g

    //subistitui o ":id" por outra regex que tem o valor real do parametro
    const paramsWithParams = path.replaceAll(routeParamsRegex, '(?<$1>[a-z0-9\\-_]+)')

    //combina URLs que seguem o padrão da rota, incluindo parâmetros dinâmicos como :id
    //Fazemos que a rota também consiga aceitar os querys params
    const pathRegex = new RegExp(`^${paramsWithParams}(?<query>\\?.*)?$`)

    

    return pathRegex
}