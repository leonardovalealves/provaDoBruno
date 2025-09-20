import { Router } from 'express';
import { getAuthentication } from '../utils/jwt.js';
import * as salaPermissaoRepo from '../repository/salaPermissaoRepository.js';
import * as salaRepo from '../repository/salaRepository.js';

const endpoints = Router();
const autenticador = getAuthentication();

endpoints.post('/sala/:sala/entrar', autenticador, async (req, resp) => {
    try {
        let salaId = Number(req.params.sala);
        let usuarioId = req.user.id;

        let id = await salaPermissaoRepo.solicitarEntrada(salaId, usuarioId);

        resp.send({
            mensagem: "Solicitação de entrada enviada com sucesso!",
            id: id
        });
    } catch (err) {
        resp.status(500).send({ erro: err.message });
    }
});

endpoints.post('/sala/:sala/aprovar/:usuario', autenticador, async (req, resp) => {
    try {
        let salaId = Number(req.params.sala);
        let usuarioId = Number(req.params.usuario);

        let sala = await salaRepo.buscarSalaPorId(salaId);
        if (!sala) {
            return resp.status(404).send({ erro: "sala não encontrads" });
        }

        if (sala.usuario_id !== req.user.id) {
            return resp.status(403).send({ erro: "somente o dono da sala pode aprovar quem entra" });
        }

        let linhasAfetadas = await salaPermissaoRepo.aprovarUsuario(salaId, usuarioId);

        if (linhasAfetadas > 0) {
            resp.send({ mensagem: "você já pode entrar" });
        } else {
            resp.status(400).send({ erro: "você não foi aprovado" });
        }
    } catch (err) {
        resp.status(500).send({ erro: err.message });
    }
});

export default endpoints;