import { connection } from './connection.js';


export async function inserirSala(novaSala) {
    const comando = 'INSERT INTO sala (nome, usuario_Id) VALUES (?, ?)'

    let [info] = await connection.query(comando, [novaSala.nome, novaSala.usuario_Id]);
    return info.insertId
}


export async function buscarSalaPorId(salaId) {
   const comando = 'SELECT * FROM sala WHERE id = ?'

   let [sala] = await connection.query(comando, [salaId]);
   return sala[0]
}

