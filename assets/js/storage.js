const CHAVE_CLIENTES = "clientes";

function listarClientes() {
  return JSON.parse(localStorage.getItem(CHAVE_CLIENTES) || "[]");
}

function salvarClientes(clientes) {
  localStorage.setItem(CHAVE_CLIENTES, JSON.stringify(clientes));
}
