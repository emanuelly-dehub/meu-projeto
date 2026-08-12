// Estado da aplicação (Dados Iniciais)
const rebanho = [
  { brinco: 'BR-001', raca: 'Nelore', peso: 520, status: 'Saudável' },
  { brinco: 'BR-002', raca: 'Angus', peso: 480, status: 'Saudável' },
  { brinco: 'BR-003', raca: 'Nelore', peso: 410, status: 'Em Observação' },
  { brinco: 'BR-004', raca: 'Brahman', peso: 560, status: 'Saudável' }
];

// Elementos DOM
const tabelaBody = document.getElementById('tabelaAnimais');
const totalGadoEl = document.getElementById('totalGado');
const pesoMedioEl = document.getElementById('pesoMedio');
const formAnimal = document.getElementById('formAnimal');

// Função para renderizar a tabela e atualizar os cards
function renderizarDashboard() {
  // Limpa a tabela
  tabelaBody.innerHTML = '';

  let somaPeso = 0;

  // Popula as linhas
  rebanho.forEach((animal, index) => {
    somaPeso += Number(animal.peso);

    const tr = document.createElement('tr');
    const statusClass = animal.status === 'Saudável' ? 'badge-ok' : 'badge-warn';

    tr.innerHTML = `
      <td><strong>${animal.brinco}</strong></td>
      <td>${animal.raca}</td>
      <td>${animal.peso} kg</td>
      <td><span class="badge ${statusClass}">${animal.status}</span></td>
      <td>
        <button class="btn-danger" onclick="removerAnimal(${index})">
          Excluir
        </button>
      </td>
    `;
    tabelaBody.appendChild(tr);
  });

  // Atualiza métricas
  const total = rebanho.length;
  const media = total > 0 ? (somaPeso / total).toFixed(1) : 0;

  totalGadoEl.textContent = total;
  pesoMedioEl.textContent = `${media} kg`;
}

// Adicionar novo animal
formAnimal.addEventListener('submit', function(e) {
  e.preventDefault();

  const novoAnimal = {
    brinco: document.getElementById('brinco').value,
    raca: document.getElementById('raca').value,
    peso: parseFloat(document.getElementById('peso').value),
    status: document.getElementById('status').value
  };

  rebanho.push(novoAnimal);
  renderizarDashboard();

  // Limpa formulário
  formAnimal.reset();
});

// Remover animal
function removerAnimal(index) {
  rebanho.splice(index, 1);
  renderizarDashboard();
}

// Inicialização da tela
renderizarDashboard();
