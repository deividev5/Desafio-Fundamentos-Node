export async function json(req,res){

    const buffers = []

    //Pega as partes dos dados e guarda no array buffers
    for await (const chuck of req){
        buffers.push(chuck)
    }

    //Junta todos os pedaços convertendo em strings e depois em objeto Json
    try{
        req.body = JSON.parse(Buffer.concat(buffers).toString())
    }catch {
        req.body = null;
    }

    //Definindo o cabeçalho de resposta
    res.setHeader('Content-Type', 'application/json')
}