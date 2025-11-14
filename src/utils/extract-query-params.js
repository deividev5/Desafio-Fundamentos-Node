
export function extractQueryParams(query){
    return query
    .substr(1) // remove o "?" do começo
    .split('&') // separa cada par: chave=valor
    .reduce((queryParams, param) => {
        const [key, value] = param.split('=') // divide em chave e valor
        queryParams[key] = decodeURIComponent(value) //adiciona no objeto final e decodifica caracteres como %20
        return queryParams
    }, {})
}
