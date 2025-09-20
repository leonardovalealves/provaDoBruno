import { connection } from './connection.js';


export async function inserirMensagem(mensagem) {
    const comando = 'INSERT INTO chat (usuario_id, sala_id, mensagem, criacao) VALUES (?, ?, ?)'
    let [info] = await connection.query(comando, [mensagem.usuario_id, mensagem.sala_id, mensagem.mensagem, mensagem.criacao])
    return info.insertMensagem
}


export async function listarMensagensPorSala(salaId) {
    const comando = `
        SELECT chat.id, chat.mensagem, chat.criacao, usuario.id, usuario.nome
        FROM chat 
        INNER JOIN usuario ON chat.usuario_id = usuario.id
        WHERE chat.sala_id = ?
    `;
    
    let [registros] = await connection.query(comando, [salaId]);
    return registros;
}