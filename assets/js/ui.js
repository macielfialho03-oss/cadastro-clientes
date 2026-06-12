const form = document.querySelector("#cliente-form");
const lista = document.querySelector("#lista-clientes");
const busca = document.querySelector("#busca");
const cancelar = document.querySelector("#cancelar");
const alerta = document.querySelector("#alerta");
const total = document.querySelector("#total-clientes");
const campos = {
  id: document.querySelector("#cliente-id"),
  nome: document.querySelector("#nome"),
  email: document.querySelector("#email"),
  telefone: document.querySelector("#telefone"),
};

function escapar(texto) {
  const elemento = document.createElement("div");
  elemento.textContent = texto;
  return elemento.innerHTML;
}

function mostrarAlerta(mensagem, tipo = "success") {
  alerta.innerHTML = `<div class="alert alert-${tipo}" role="alert">${escapar(mensagem)}</div>`;
}

function limparFormulario() {
  form.reset();
  campos.id.value = "";
  cancelar.classList.add("d-none");
  campos.nome.focus();
}

function renderizarClientes(filtro = "") {
  const clientes = listarClientes();
  const termo = filtro.trim().toLowerCase();
  const filtrados = clientes.filter((cliente) =>
    [cliente.nome, cliente.email, cliente.telefone].some((valor) =>
      valor.toLowerCase().includes(termo)
    )
  );

  total.textContent = `${clientes.length} ${clientes.length === 1 ? "cliente" : "clientes"}`;

  if (!filtrados.length) {
    lista.innerHTML = `<tr><td colspan="3" class="text-center text-body-secondary py-4">
      ${clientes.length ? "Nenhum cliente encontrado." : "Nenhum cliente cadastrado."}
    </td></tr>`;
    return;
  }

  lista.innerHTML = filtrados.map((cliente) => `
    <tr>
      <td class="fw-semibold">${escapar(cliente.nome)}</td>
      <td>
        <div>${escapar(cliente.email)}</div>
        <small class="text-body-secondary">${escapar(cliente.telefone)}</small>
      </td>
      <td class="text-end text-nowrap">
        <button class="btn btn-sm btn-outline-primary" data-acao="editar" data-id="${cliente.id}">Editar</button>
        <button class="btn btn-sm btn-outline-danger" data-acao="excluir" data-id="${cliente.id}">Excluir</button>
      </td>
    </tr>
  `).join("");
}
