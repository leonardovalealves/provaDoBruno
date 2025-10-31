import ajudaController from './ajudaController.js'

export function adicionarRotas(api) {
  api.use(ajudaController);
}