import { connection } from './connection.js';

export async function solicitarEntrada(salaId, usuarioId) {
    const comando = 
        'INSERT INTO sala_permissao (sala_id, usuario_id, aprovado) VALUES (?, ?, false)'
    const [info] = await connection.query(comando, [salaId, usuarioId]);
    return info.insertId;
}


export async function aprovarUsuario(salaId, usuarioId) {
    const comando = 
        'UPDATE sala_permissao SET aprovado = true WHERE sala_id = ? AND usuario_id = ?'
    const [info] = await connection.query(comando, [salaId, usuarioId]);
    return info.linhasAfetadas;
}
