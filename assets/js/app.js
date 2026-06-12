form.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const cliente = {
    id: campos.id.value || crypto.randomUUID(),
    nome: campos.nome.value.trim(),
    email: campos.email.value.trim(),
    telefone: campos.telefone.value.trim(),
  };
  const clientes = listarClientes();
  const indice = clientes.findIndex((item) => item.id === cliente.id);

  if (indice >= 0) {
    clientes[indice] = cliente;
    mostrarAlerta("Cliente atualizado com sucesso.");
  } else {
    clientes.push(cliente);
    mostrarAlerta("Cliente cadastrado com sucesso.");
  }

  salvarClientes(clientes);
  limparFormulario();
  renderizarClientes(busca.value);
});

lista.addEventListener("click", (evento) => {
  const botao = evento.target.closest("button[data-acao]");
  if (!botao) return;

  const clientes = listarClientes();
  const cliente = clientes.find((item) => item.id === botao.dataset.id);
  if (!cliente) return;

  if (botao.dataset.acao === "editar") {
    Object.keys(campos).forEach((campo) => {
      campos[campo].value = cliente[campo];
    });
    cancelar.classList.remove("d-none");
    campos.nome.focus();
    return;
  }

  if (confirm(`Excluir ${cliente.nome}?`)) {
    salvarClientes(clientes.filter((item) => item.id !== cliente.id));
    renderizarClientes(busca.value);
    mostrarAlerta("Cliente excluído.", "warning");
  }
});

busca.addEventListener("input", () => renderizarClientes(busca.value));
cancelar.addEventListener("click", limparFormulario);
renderizarClientes();
