import { Router } from 'express';
import { getAuthentication } from '../utils/jwt.js';

import * as salaPermissaoRepo from '../repository/salaPermissaoRepository.js';
import * as chatRepo from '../repository/chatRepository.js';

const endpoints = Router();
const autenticador = getAuthentication();


endpoints.post('/chat/:sala', autenticador, async (req, resp) => {
    let mensagem = req.body;
    let id = await chatRepo.inserirMensagem(mensagem);
    resp.send({novaMensagem: mensagem})
});


endpoints.get('/chat/:salaId', async (req, resp) => {
  let salaId = Number(req.params.salaId);
  let mensagens = await chatRepo.listarMensagensPorSala(salaId);
  resp.send(mensagens);
});

  

export default endpoints;
