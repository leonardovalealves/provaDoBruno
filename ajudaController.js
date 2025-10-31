import { Router } from "express";
const endpoints = Router();

export async function inserirAjuda(novaAjuda) {
    const comando = `
      INSERT INTO ajuda
         (id, problema, motivo, gravidade, resolucao, musica, livro, filme, exercicio_fisico, pessoa_conversar)
VALUES
      (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `
  
    const [info] = await conection.query(comando, [id, problema, motivo, gravidade, resolucao, musica, livro, filme, exercicio_fisico, pessoa_conversar])
  return info.insertId;
  }
export default endpoints;