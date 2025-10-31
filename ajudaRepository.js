import { inserirAjuda } from "./ajudaController.js"
import express from 'express'

const api = express();
api.use(express.json());

api.post('/ajuda', async (req, resp) => {
  let novaAjuda = req.body;
  
  let id = await inserirAjuda(novaAjuda);

  resp.send({
    novoId: id
  })
})

api.listen(5010, () => console.log('API subiu com sucesso!'));