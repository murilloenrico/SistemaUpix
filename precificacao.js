
const toggleBtn = document.getElementById('theme-toggle');
const body = document.body;

// Verifica se o usuário já tem preferência salva
if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-mode');
    toggleBtn.textContent = '🌞';
}

toggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    const isDark = body.classList.contains('dark-mode');
    toggleBtn.textContent = isDark ? '🌞' : '🌙';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});



window.onload = () => {
  const { jsPDF } = window.jspdf;
  window.jsPDF = jsPDF;
  document.getElementById("parceiro").addEventListener("change", atualizarNNIeCross);
  document.getElementById("btnCalcular").addEventListener("click", handleCalcular);
  document.getElementById("btnGerarPDF").addEventListener("click", gerarPDF);
};

const nniCrossPadrao = {
  "WOW": "POP Suzano",
  "BRASILTECPAR": "Guarulhos",
  "GIGA+FIBRA": "Equinix SP3",
  "TELIUM": "Telium DC",
  "MASTER": "Equinix SP4",
  "NBN": "G8 Manaus",
  "VIVAS": "São José dos Campos",
  "PANDA": "Vergueiro",
  "VIPWAY": "Equinix SP1",
  "MUNDIVOX": "Equinix SP4",
  "BRDIGITAL": "BR Digital",
  "ALTAREDE": "Equinix SP4",
  "MEGA": "Equinix SP3",
  "NETTURBO": "Equinix SP2",
  "UFINET": "Guarulhos",
  "NWI": "Equinix SP4",
  "HOSTFIBER": "Equinix SP4",
  "DESKTOP": "Ascenty SP2"
};

window.dadosPDF = null;

function atualizarNNIeCross() {
  const parceiroSelect = document.getElementById("parceiro");
  const nniCode = parceiroSelect.value.trim();
  const labelNNI = document.getElementById("nniLabel");
  const crossLabel = document.getElementById("crossNNI");
  const crossSelect = document.getElementById("crossValue");

  if (nniCode) {
    labelNNI.textContent = "NNI correspondente: SIM";
    labelNNI.style.color = "#06d6a0";

    const dc = nniCrossPadrao[nniCode] || "Data Center indefinido";
    crossLabel.textContent = `Data Center: ${dc}`;
    crossLabel.style.color = "#003080";

    crossSelect.disabled = true;
    crossSelect.style.opacity = "0.5";
    crossSelect.value = "0";
  } else {
    labelNNI.textContent = "NNI correspondente: NÃO";
    labelNNI.style.color = "#ff6b6b";

    crossLabel.textContent = "Data Center: (Selecione manualmente)";
    crossLabel.style.color = "#555";

    crossSelect.disabled = false;
    crossSelect.style.opacity = "1";
  }
}

function handleCalcular() {
  const parceiroSelect = document.getElementById("parceiro");
  const nniCode = parceiroSelect.value.trim();
  const parceiroNome = parceiroSelect.options[parceiroSelect.selectedIndex].text;
  const mb = document.getElementById("mb").value || "Não selecionado";
  const custo = parseFloat(document.getElementById("custo").value) || 0;
  const nrc = parseFloat(document.getElementById("nrc").value) || 0;
  const crossValue = parseFloat(document.getElementById("crossValue").value) || 0;
  const crossText = document.getElementById("crossValue").selectedOptions[0].text;
  const barramentoValue = parseFloat(document.getElementById("barramentoValue").value) || 0;
  const barramentoText = document.getElementById("barramentoValue").selectedOptions[0].text;

  if (!custo) return alert("Informe o preço de custo mensal (MRC) do parceiro");
  if (!nrc) return alert("Informe o preço de custo de instalação (NRC) do parceiro");

  let usadoCrossText = "Não";
  let usadoCrossNumeric = 0;
  if (nniCode) {
    usadoCrossText = nniCrossPadrao[nniCode] || "Data Center indefinido";
    usadoCrossNumeric = 0;
  } else {
    usadoCrossText = crossText !== "-- Selecione --" ? crossText : "Não";
    usadoCrossNumeric = crossValue;
  }

  const nossoMRC = (custo * 2) + usadoCrossNumeric + (barramentoValue || 0);
  const nossoNRC = (nrc * 2) + usadoCrossNumeric;
  const nossoMRC_USD = (nossoMRC / 5.2).toFixed(2);
  const nossoNRC_USD = (nossoNRC / 5.2).toFixed(2);

  window.dadosPDF = {
    parceiro: parceiroNome,
    mb,
    custo,
    nrc,
    crossNumeric: usadoCrossNumeric,
    crossLabel: usadoCrossText,
    barramentoNumeric: barramentoValue,
    barramentoLabel: barramentoText,
    nossoMRC,
    nossoNRC,
    nossoMRC_USD,
    nossoNRC_USD,
    nniTexto: nniCode ? "Sim" : "Não"
  };

  // resultado visual e interativo
  const resultadoEl = document.getElementById("resultado");
  resultadoEl.innerHTML = `
    <div class="resultado-box animate">
      <h3>Resumo da Precificação</h3>
      <p><strong>Parceiro:</strong> ${window.dadosPDF.parceiro}</p>
      <p><strong>NNI:</strong> ${window.dadosPDF.nniTexto}</p>
      <p><strong>Data Center / Cross:</strong> ${window.dadosPDF.crossLabel}</p>
      <p><strong>Velocidade:</strong> ${window.dadosPDF.mb}</p>
      <hr>
      <p><strong>MRC parceiro:</strong> R$ ${custo.toFixed(2)}</p>
      <p><strong>NRC parceiro:</strong> R$ ${nrc.toFixed(2)}</p>
      <p><strong>Barramento:</strong> ${barramentoText} (R$ ${barramentoValue || 0})</p>
      <p><strong>Cross:</strong> ${usadoCrossText} (R$ ${usadoCrossNumeric || 0})</p>
      <hr>
      <h4>💰 Nosso MRC: <span>R$ ${nossoMRC.toFixed(2)}</span> | $${nossoMRC_USD}</h4>
      <h4>⚙️ Nosso NRC: <span>R$ ${nossoNRC.toFixed(2)}</span> | $${nossoNRC_USD}</h4>
    </div>
  `;

  document.getElementById("btnGerarPDF").disabled = false;
}


function gerarPDF() {
  if (!window.dadosPDF) return alert("Primeiro clique em Calcular para gerar os valores.");

  const d = window.dadosPDF;
  const moeda = document.getElementById("moedaSelect").value || "BRL";
  const simbolo = moeda === "USD" ? "$" : "R$";
  const mrcFinal = moeda === "USD" ? d.nossoMRC_USD : d.nossoMRC.toFixed(2);
  const nrcFinal = moeda === "USD" ? d.nossoNRC_USD : d.nossoNRC.toFixed(2);

  const doc = new jsPDF();
  let y = 18;

  // header
  doc.setFontSize(18);
  doc.text("RECIBO DE PRECIFICAÇÃO", 105, y, { align: "center" });
  y += 10;
  doc.setFontSize(11);
  doc.text("Upix Networks Telecomunicações Ltda", 12, y); y += 6;
  doc.text("CNPJ: 03.564.916/0001-62", 12, y); y += 8;

  doc.setDrawColor(11,111,191);
  doc.line(10, y, 200, y);
  y += 8;

  // dados técnicos
  doc.setFontSize(12);
  doc.text(`Parceiro: ${d.parceiro}`, 12, y); y += 8;
  doc.text(`Velocidade: ${d.mb}`, 12, y); y += 8;
  doc.text(`NNI: ${d.nniTexto}`, 12, y); y += 8;
  doc.text(`Cross/Data Center: ${d.crossLabel}`, 12, y); y += 8;
  doc.text(`Barramento: ${d.barramentoLabel}`, 12, y); y += 10;

  doc.setDrawColor(11,111,191);
  doc.line(10, y, 200, y);
  y += 8;

  // valores detalhados
  doc.setFontSize(11);
  doc.text("DETALHAMENTO DOS VALORES:", 12, y); y += 8;
  doc.text(`Valor do parceiro (MRC): R$ ${d.custo.toFixed(2)}`, 12, y); y += 7;
  doc.text(`Valor do parceiro (NRC): R$ ${d.nrc.toFixed(2)}`, 12, y); y += 7;
  doc.text(`Barramento: ${d.barramentoLabel} - R$ ${d.barramentoNumeric || 0}`, 12, y); y += 7;
  doc.text(`Cross aplicado: ${d.crossLabel} - R$ ${d.crossNumeric || 0}`, 12, y); y += 10;

  doc.setDrawColor(11,111,191);
  doc.line(10, y, 200, y);
  y += 8;

  // resumo final (MRC/NRC)
  doc.setFontSize(13);
  doc.text(`MRC (${moeda}): ${simbolo} ${mrcFinal}`, 12, y); y += 8;
  doc.text(`NRC (${moeda}): ${simbolo} ${nrcFinal}`, 12, y); y += 12;

  doc.setFontSize(9);
  doc.text("Todos os valores estão detalhados para conferência e registro.", 12, y);
  y += 8;
  doc.text("Desenvolvido por Murillo Pimenta", 12, y);

  // opcional: colocar logo pequeno no topo direito (carregado via URL pode falhar em alguns contextos)
  // doc.addImage(imageDataUrl,'PNG',160,10,35,12);

  // salvar
  const partnerSafe = d.parceiro.replace(/\s+/g,'_').replace(/[^\w_-]/g,'');
  doc.save(`recibo_precificacao_${partnerSafe}.pdf`);
}
