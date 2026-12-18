const TOTAL_ALUNOS = 20;

const DISCIPLINAS = [
  // Área Fundamental (1 a 17)
  { id: 1, nome: "Armamento e Tiro Policial", area: "FUNDAMENTAL", areaLabel: "Fundamental", vas: 1 },
  { id: 2, nome: "Comunicação Social", area: "FUNDAMENTAL", areaLabel: "Fundamental", vas: 1 },
  { id: 3, nome: "Deontologia Profissional", area: "FUNDAMENTAL", areaLabel: "Fundamental", vas: 1 },
  { id: 4, nome: "Direito Administrativo", area: "FUNDAMENTAL", areaLabel: "Fundamental", vas: 1 },
  { id: 5, nome: "Direito Disciplinar", area: "FUNDAMENTAL", areaLabel: "Fundamental", vas: 1 },
  { id: 6, nome: "Direito Penal, Penal Militar e Processual Penal Militar", area: "FUNDAMENTAL", areaLabel: "Fundamental", vas: 1 },
  { id: 7, nome: "Direitos Humanos e Constitucional", area: "FUNDAMENTAL", areaLabel: "Fundamental", vas: 1 },
  { id: 8, nome: "Educação Física Militar", area: "FUNDAMENTAL", areaLabel: "Fundamental", vas: 4 },
  { id: 9, nome: "Fundamentos da Gestão Pública", area: "FUNDAMENTAL", areaLabel: "Fundamental", vas: 1 },
  { id: 10, nome: "História das Polícias e Corpos de Bombeiros", area: "FUNDAMENTAL", areaLabel: "Fundamental", vas: 1 },
  { id: 11, nome: "Legislação Institucional", area: "FUNDAMENTAL", areaLabel: "Fundamental", vas: 1 },
  { id: 12, nome: "Língua e Documentação Técnica", area: "FUNDAMENTAL", areaLabel: "Fundamental", vas: 1 },
  { id: 13, nome: "Natação", area: "FUNDAMENTAL", areaLabel: "Fundamental", vas: 2 },
  { id: 14, nome: "Ordem Unida", area: "FUNDAMENTAL", areaLabel: "Fundamental", vas: 1 },
  { id: 15, nome: "Saúde e Segurança Aplicada ao Trabalho", area: "FUNDAMENTAL", areaLabel: "Fundamental", vas: 1 },
  { id: 16, nome: "Sistema de Comando de Incidentes", area: "FUNDAMENTAL", areaLabel: "Fundamental", vas: 1 },
  { id: 17, nome: "Tecnologia da Informação", area: "FUNDAMENTAL", areaLabel: "Fundamental", vas: 1 },

  // Área Profissional / Operacional (18 a 38)
  { id: 18, nome: "Atendimento Pré-Hospitalar I", area: "PROFISSIONAL", areaLabel: "Profissional / Operacional", vas: 2 },
  { id: 19, nome: "Atendimento Pré-Hospitalar II", area: "PROFISSIONAL", areaLabel: "Profissional / Operacional", vas: 2 },
  { id: 20, nome: "Busca Aquática", area: "PROFISSIONAL", areaLabel: "Profissional / Operacional", vas: 1 },
  { id: 21, nome: "Busca e Resgate em Estruturas Colapsadas", area: "PROFISSIONAL", areaLabel: "Profissional / Operacional", vas: 1 },
  { id: 22, nome: "Busca Terrestre", area: "PROFISSIONAL", areaLabel: "Profissional / Operacional", vas: 1 },
  { id: 23, nome: "Combate a Incêndios Florestais", area: "PROFISSIONAL", areaLabel: "Profissional / Operacional", vas: 1 },
  { id: 24, nome: "Combate a Incêndios Urbanos", area: "PROFISSIONAL", areaLabel: "Profissional / Operacional", vas: 3 },
  { id: 25, nome: "Comportamento do Fogo em Compartimentos", area: "PROFISSIONAL", areaLabel: "Profissional / Operacional", vas: 1 },
  { id: 26, nome: "Espaço Confinado", area: "PROFISSIONAL", areaLabel: "Profissional / Operacional", vas: 1 },
  { id: 27, nome: "Fundamentos da Perícia de Incêndio", area: "PROFISSIONAL", areaLabel: "Profissional / Operacional", vas: 1 },
  { id: 28, nome: "Intervenção em Emergências com Produtos Perigosos", area: "PROFISSIONAL", areaLabel: "Profissional / Operacional", vas: 1 },
  { id: 29, nome: "Primeira Intervenção em Crises", area: "PROFISSIONAL", areaLabel: "Profissional / Operacional", vas: 1 },
  { id: 30, nome: "Psicologia das Emergências", area: "PROFISSIONAL", areaLabel: "Profissional / Operacional", vas: 1 },
  { id: 31, nome: "Salvamento Aquático", area: "PROFISSIONAL", areaLabel: "Profissional / Operacional", vas: 1 },
  { id: 32, nome: "Salvamento em Águas Rápidas", area: "PROFISSIONAL", areaLabel: "Profissional / Operacional", vas: 1 },
  { id: 33, nome: "Salvamento em Altura", area: "PROFISSIONAL", areaLabel: "Profissional / Operacional", vas: 3 },
  { id: 34, nome: "Salvamento Terrestre", area: "PROFISSIONAL", areaLabel: "Profissional / Operacional", vas: 1 },
  { id: 35, nome: "Salvamento Veicular", area: "PROFISSIONAL", areaLabel: "Profissional / Operacional", vas: 1 },
  { id: 36, nome: "Segurança Contra Incêndio e Pânico", area: "PROFISSIONAL", areaLabel: "Profissional / Operacional", vas: 2 },
  { id: 37, nome: "Sistema de Defesa Civil", area: "PROFISSIONAL", areaLabel: "Profissional / Operacional", vas: 1 },
  { id: 38, nome: "Telecomunicações", area: "PROFISSIONAL", areaLabel: "Profissional / Operacional", vas: 1 },

  // Área Complementar (39 a 44)
  { id: 39, nome: "Atividade Social Comunitária", area: "COMPLEMENTAR", areaLabel: "Complementar", vas: 0, tipo: "conceito" },
  { id: 40, nome: "Estágio na Vistoria", area: "COMPLEMENTAR", areaLabel: "Complementar", vas: 0, tipo: "conceito" },
  { id: 41, nome: "Estágio no AA", area: "COMPLEMENTAR", areaLabel: "Complementar", vas: 0, tipo: "conceito" },
  { id: 42, nome: "Estágio no ABTR", area: "COMPLEMENTAR", areaLabel: "Complementar", vas: 0, tipo: "conceito" },
  { id: 43, nome: "Estágio no COBOM", area: "COMPLEMENTAR", areaLabel: "Complementar", vas: 0, tipo: "conceito" },
  { id: 44, nome: "Estágios em Ambientes Hospitalares", area: "COMPLEMENTAR", areaLabel: "Complementar", vas: 0, tipo: "conceito" }
];

const STORAGE_KEY_V2 = "cfp_turma_20_v2";
const STORAGE_KEY_V1 = "cfp_notas_v1";

function criarListaAlunosPadrao() {
  return Array.from({ length: TOTAL_ALUNOS }, (_, idx) => ({
    id: idx + 1,
    nome: `Aluno ${String(idx + 1).padStart(2, "0")}`,
    notas: {}
  }));
}

let estado = {
  alunos: criarListaAlunosPadrao(),
  alunoAtivoId: 1,
  modo: "VA",
  decimais: 2,
  abaAtiva: "disciplinas",
  areaFiltro: "TODAS",
  busca: "",
  filtroPendentes: "TODAS",
  areaGrafico: "TODAS",
  ordemGrafico: "ID",
  barraSelecionadaId: null,
  rankingSelecionadoId: null
};

function garantirEstruturaAlunos() {
  if (!Array.isArray(estado.alunos) || estado.alunos.length !== TOTAL_ALUNOS) {
    const mapa = new Map((estado.alunos || []).map((a) => [a.id, a]));
    estado.alunos = Array.from({ length: TOTAL_ALUNOS }, (_, idx) => {
      const id = idx + 1;
      const existente = mapa.get(id);
      return existente
        ? { id, nome: existente.nome || `Aluno ${String(id).padStart(2, "0")}`, notas: existente.notas || {} }
        : { id, nome: `Aluno ${String(id).padStart(2, "0")}`, notas: {} };
    });
  }
  if (!estado.alunos.some((a) => a.id === estado.alunoAtivoId)) {
    estado.alunoAtivoId = 1;
  }
}

function carregarEstado() {
  try {
    const salvoV2 = localStorage.getItem(STORAGE_KEY_V2);
    if (salvoV2) {
      const parsed = JSON.parse(salvoV2);
      estado = { ...estado, ...parsed };
      garantirEstruturaAlunos();
      return;
    }

    const salvoV1 = localStorage.getItem(STORAGE_KEY_V1);
    if (salvoV1) {
      const parsedV1 = JSON.parse(salvoV1);
      estado.alunos = criarListaAlunosPadrao();
      estado.alunos[0].notas = parsedV1.notas || {};
      estado.modo = parsedV1.modo || "VA";
      estado.decimais = parsedV1.decimais || 2;
      salvarEstado();
    }
  } catch (e) {
    console.error("Erro ao carregar dados:", e);
  }
}

function salvarEstado() {
  try {
    localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(estado));
  } catch (e) {
    console.error("Erro ao salvar dados:", e);
  }
}

function obterAlunoAtivo() {
  return estado.alunos.find((a) => a.id === estado.alunoAtivoId) || estado.alunos[0];
}

function obterRegistroDisciplina(aluno, disc) {
  if (!aluno.notas[disc.id]) {
    aluno.notas[disc.id] = {
      vas: Array.from({ length: disc.vas }, () => null),
      conceito: null
    };
  }
  const reg = aluno.notas[disc.id];
  if (disc.vas > 0 && (!Array.isArray(reg.vas) || reg.vas.length !== disc.vas)) {
    reg.vas = Array.from({ length: disc.vas }, (_, i) =>
      Array.isArray(reg.vas) && reg.vas[i] !== undefined ? reg.vas[i] : null
    );
  }
  return reg;
}

function calcularMediaDisciplina(aluno, disc) {
  if (disc.tipo === "conceito") return null;
  const reg = obterRegistroDisciplina(aluno, disc);
  const preenchidas = reg.vas.filter((v) => typeof v === "number" && !Number.isNaN(v));
  if (preenchidas.length === 0) return null;
  return preenchidas.reduce((acc, v) => acc + v, 0) / preenchidas.length;
}

function calcularEstatisticasAluno(aluno) {
  let todasVAs = [];
  let mediasDisc = [];
  let materiasPendentes = 0;
  let vasFaltantes = 0;
  let estagiosPendentes = 0;
  let estagiosAptos = 0;

  for (const disc of DISCIPLINAS) {
    const reg = obterRegistroDisciplina(aluno, disc);
    if (disc.tipo === "conceito") {
      if (!reg.conceito) {
        materiasPendentes++;
        estagiosPendentes++;
      } else if (reg.conceito === "APTO") {
        estagiosAptos++;
      }
    } else {
      let feitas = 0;
      for (const v of reg.vas) {
        if (typeof v === "number" && !Number.isNaN(v)) {
          todasVAs.push(v);
          feitas++;
        }
      }
      if (feitas > 0) {
        mediasDisc.push(calcularMediaDisciplina(aluno, disc));
      }
      const faltam = disc.vas - feitas;
      if (faltam > 0) {
        materiasPendentes++;
        vasFaltantes += faltam;
      }
    }
  }

  let mediaGeral = null;
  if (estado.modo === "VA") {
    if (todasVAs.length > 0) {
      mediaGeral = todasVAs.reduce((a, b) => a + b, 0) / todasVAs.length;
    }
  } else {
    if (mediasDisc.length > 0) {
      mediaGeral = mediasDisc.reduce((a, b) => a + b, 0) / mediasDisc.length;
    }
  }

  return {
    mediaGeral,
    vasFeitas: todasVAs.length,
    discAvaliadas: mediasDisc.length,
    materiasPendentes,
    vasFaltantes,
    estagiosPendentes,
    estagiosAptos
  };
}

function calcularRankingTurma() {
  const lista = estado.alunos.map((aluno) => ({
    aluno,
    stats: calcularEstatisticasAluno(aluno)
  }));

  lista.sort((a, b) => {
    const ma = a.stats.mediaGeral;
    const mb = b.stats.mediaGeral;
    if (ma === null && mb === null) return a.aluno.id - b.aluno.id;
    if (ma === null) return 1;
    if (mb === null) return -1;
    if (mb !== ma) return mb - ma;
    if (b.stats.vasFeitas !== a.stats.vasFeitas) return b.stats.vasFeitas - a.stats.vasFeitas;
    return a.aluno.id - b.aluno.id;
  });

  let posAtual = 0;
  let ultimaMedia = null;
  return lista.map((item, idx) => {
    let posicao = null;
    if (item.stats.mediaGeral !== null) {
      if (ultimaMedia === null || Math.abs(item.stats.mediaGeral - ultimaMedia) > 1e-9) {
        posAtual = idx + 1;
        ultimaMedia = item.stats.mediaGeral;
      }
      posicao = posAtual;
    }
    return { ...item, posicao };
  });
}

function renderizarSelectAlunos() {
  const sel = document.getElementById("selectAlunoAtivo");
  const valorAnterior = estado.alunoAtivoId;
  sel.innerHTML = "";
  for (const aluno of estado.alunos) {
    const opt = document.createElement("option");
    opt.value = String(aluno.id);
    opt.textContent = `${String(aluno.id).padStart(2, "0")} — ${aluno.nome}`;
    sel.appendChild(opt);
  }
  sel.value = String(valorAnterior);
}

function atualizarResumoTopo() {
  const alunoAtivo = obterAlunoAtivo();
  const ranking = calcularRankingTurma();
  const meuItem = ranking.find((r) => r.aluno.id === alunoAtivo.id);
  const stats = meuItem.stats;
  const comNota = ranking.filter((r) => r.stats.mediaGeral !== null).length;

  const elNumero = document.getElementById("mediaGeral");
  const elDetalhe = document.getElementById("mediaDetalhe");
  const elModoLabel = document.getElementById("modoLabel");
  const elPosicao = document.getElementById("posicaoAlunoPill");

  elNumero.textContent = stats.mediaGeral === null ? "--" : stats.mediaGeral.toFixed(estado.decimais);

  if (estado.modo === "VA") {
    elModoLabel.textContent = "Média por VA (49)";
    elDetalhe.textContent = `/10 · ${stats.vasFeitas} de 49 VAs`;
  } else {
    elModoLabel.textContent = "Média por Disciplina (38)";
    elDetalhe.textContent = `/10 · ${stats.discAvaliadas} de 38 matérias`;
  }

  elPosicao.textContent = meuItem.posicao ? `Ranking: ${meuItem.posicao}º/${comNota}` : "Ranking: --";

  document.getElementById("badgePendentes").textContent = String(stats.materiasPendentes);
  document.getElementById("badgeAvaliadas").textContent = String(stats.discAvaliadas);
  document.getElementById("badgeRankingAtivos").textContent = String(comNota);

  document.getElementById("tituloPendentesAluno").textContent = `Pendências — ${alunoAtivo.nome}`;
  document.getElementById("tituloGraficoAluno").textContent = `Desempenho por Matéria — ${alunoAtivo.nome}`;
  document.getElementById("kpiVAsFaltantes").textContent = String(stats.vasFaltantes);
  document.getElementById("kpiEstagiosFaltantes").textContent = String(stats.estagiosPendentes);
  document.getElementById("textoResumoPendentes").textContent =
    stats.materiasPendentes === 0
      ? "Todas as 44 disciplinas e estágios já foram lançados para este aluno."
      : `${stats.materiasPendentes} matérias ainda possuem avaliações ou estágios sem lançamento.`;
}

function criarCardDisciplina(aluno, disc, destacarVazios = false) {
  const reg = obterRegistroDisciplina(aluno, disc);
  const card = document.createElement("article");
  card.className = `card-disc ${disc.vas > 1 ? "multi-va" : ""}`;

  const top = document.createElement("div");
  top.className = "card-top";

  let tagPendenciaHtml = "";
  if (destacarVazios) {
    if (disc.tipo === "conceito") {
      tagPendenciaHtml = `<div class="disc-pend-tag">Falta: Definir Apto ou Inapto</div>`;
    } else {
      const faltantes = [];
      reg.vas.forEach((v, idx) => {
        if (typeof v !== "number") {
          faltantes.push(disc.vas === 1 ? "VA única" : `VA ${idx + 1}`);
        }
      });
      tagPendenciaHtml = `<div class="disc-pend-tag">Falta: ${faltantes.join(", ")}</div>`;
    }
  }

  const info = document.createElement("div");
  info.innerHTML = `
    <div>
      <span class="disc-num">#${String(disc.id).padStart(2, "0")}</span>
      <span class="disc-nome">${disc.nome}</span>
    </div>
    <div class="disc-area">${disc.areaLabel}</div>
    ${tagPendenciaHtml}
  `;

  const resumo = document.createElement("div");
  resumo.className = "disc-resumo";

  if (disc.tipo === "conceito") {
    const statusText = reg.conceito || "Pendente";
    const cls = reg.conceito === "APTO" ? "ok" : reg.conceito === "INAPTO" ? "warn" : "pendente";
    resumo.innerHTML = `
      <div class="disc-media ${cls}">${statusText}</div>
      <div class="disc-va-tag">Apto / Inapto</div>
    `;
  } else {
    const mediaDisc = calcularMediaDisciplina(aluno, disc);
    const feitas = reg.vas.filter((v) => typeof v === "number").length;
    const cls = mediaDisc === null ? "pendente" : mediaDisc >= 7 ? "ok" : "warn";
    resumo.innerHTML = `
      <div class="disc-media ${cls}">${mediaDisc === null ? "--" : mediaDisc.toFixed(estado.decimais)}</div>
      <div class="disc-va-tag">${disc.vas === 1 ? "1 VA" : `${disc.vas} VAs (${feitas}/${disc.vas})`}</div>
    `;
  }

  top.appendChild(info);
  top.appendChild(resumo);
  card.appendChild(top);

  if (disc.tipo === "conceito") {
    const group = document.createElement("div");
    group.className = "conceito-group";

    const btnApto = document.createElement("button");
    btnApto.type = "button";
    btnApto.className = `btn-conceito ${reg.conceito === "APTO" ? "ativo-apto" : ""}`;
    btnApto.textContent = "APTO";
    btnApto.addEventListener("click", () => {
      reg.conceito = reg.conceito === "APTO" ? null : "APTO";
      salvarEstado();
      renderizarTudo();
    });

    const btnInapto = document.createElement("button");
    btnInapto.type = "button";
    btnInapto.className = `btn-conceito ${reg.conceito === "INAPTO" ? "ativo-inapto" : ""}`;
    btnInapto.textContent = "INAPTO";
    btnInapto.addEventListener("click", () => {
      reg.conceito = reg.conceito === "INAPTO" ? null : "INAPTO";
      salvarEstado();
      renderizarTudo();
    });

    group.appendChild(btnApto);
    group.appendChild(btnInapto);
    card.appendChild(group);
  } else {
    const grid = document.createElement("div");
    grid.className = "vas-grid";

    for (let i = 0; i < disc.vas; i++) {
      const item = document.createElement("div");
      item.className = "va-item";

      const label = document.createElement("label");
      label.textContent = disc.vas === 1 ? "Nota (VA)" : `VA ${i + 1}`;

      const input = document.createElement("input");
      input.type = "number";
      input.inputMode = "decimal";
      input.step = "0.01";
      input.min = "0";
      input.max = "10";
      input.placeholder = "0.00";
      const estaVazio = typeof reg.vas[i] !== "number";
      input.className = `va-input ${destacarVazios && estaVazio ? "vazio-destaque" : ""}`;
      input.value = !estaVazio ? String(reg.vas[i]) : "";

      input.addEventListener("input", (e) => {
        const raw = e.target.value.replace(",", ".");
        if (raw === "") {
          reg.vas[i] = null;
        } else {
          const num = parseFloat(raw);
          if (!Number.isNaN(num)) {
            reg.vas[i] = Math.min(10, Math.max(0, num));
          }
        }
        salvarEstado();
        atualizarResumoTopo();
      });

      input.addEventListener("change", () => {
        renderizarTudo();
      });

      item.appendChild(label);
      item.appendChild(input);
      grid.appendChild(item);
    }

    card.appendChild(grid);
  }

  return card;
}

function renderizarListaDisciplinas() {
  const aluno = obterAlunoAtivo();
  const container = document.getElementById("listaDisciplinas");
  const termo = estado.busca.trim().toLowerCase();

  const filtradas = DISCIPLINAS.filter((d) => {
    const matchArea = estado.areaFiltro === "TODAS" || d.area === estado.areaFiltro;
    const matchBusca = !termo || d.nome.toLowerCase().includes(termo) || String(d.id) === termo;
    return matchArea && matchBusca;
  });

  container.innerHTML = "";
  for (const disc of filtradas) {
    container.appendChild(criarCardDisciplina(aluno, disc, false));
  }
}

function renderizarListaPendentes() {
  const aluno = obterAlunoAtivo();
  const container = document.getElementById("listaPendentes");
  container.innerHTML = "";

  const pendentes = DISCIPLINAS.filter((disc) => {
    const reg = obterRegistroDisciplina(aluno, disc);
    if (disc.tipo === "conceito") {
      if (reg.conceito) return false;
      return estado.filtroPendentes === "TODAS" || estado.filtroPendentes === "CONCEITO";
    } else {
      const feitas = reg.vas.filter((v) => typeof v === "number").length;
      if (feitas >= disc.vas) return false;
      if (estado.filtroPendentes === "CONCEITO") return false;
      if (estado.filtroPendentes === "PARCIAL") return feitas > 0 && feitas < disc.vas;
      if (estado.filtroPendentes === "ZERADA") return feitas === 0;
      return true;
    }
  });

  if (pendentes.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "Nenhuma pendência encontrada neste filtro.";
    container.appendChild(empty);
    return;
  }

  for (const disc of pendentes) {
    container.appendChild(criarCardDisciplina(aluno, disc, true));
  }
}

function renderizarGraficoMaterias() {
  const aluno = obterAlunoAtivo();
  const host = document.getElementById("containerSvgGrafico");
  const isMobile = window.innerWidth < 640;

  let itens = DISCIPLINAS.filter((d) => {
    if (d.tipo === "conceito") return false;
    return estado.areaGrafico === "TODAS" || d.area === estado.areaGrafico;
  }).map((d) => ({
    disc: d,
    media: calcularMediaDisciplina(aluno, d),
    reg: obterRegistroDisciplina(aluno, d)
  }));

  if (estado.ordemGrafico === "DESC") {
    itens.sort((a, b) => (b.media ?? -1) - (a.media ?? -1));
  } else if (estado.ordemGrafico === "ASC") {
    itens.sort((a, b) => (a.media ?? 99) - (b.media ?? 99));
  }

  const rowHeight = 32;
  const topPad = 24;
  const bottomPad = 24;
  const leftMargin = isMobile ? 148 : 265;
  const rightMargin = 48;
  const svgWidth = Math.max(host.clientWidth || 340, isMobile ? 340 : 680);
  const chartWidth = Math.max(110, svgWidth - leftMargin - rightMargin);
  const svgHeight = topPad + itens.length * rowHeight + bottomPad;

  const statsAluno = calcularEstatisticasAluno(aluno);
  const mediaGeral = statsAluno.mediaGeral;

  let svgParts = [
    `<svg width="100%" height="${svgHeight}" viewBox="0 0 ${svgWidth} ${svgHeight}" xmlns="http://www.w3.org/2000/svg">`
  ];

  for (const t of [0, 5, 7, 10]) {
    const x = leftMargin + (t / 10) * chartWidth;
    svgParts.push(
      `<line x1="${x}" y1="${topPad - 6}" x2="${x}" y2="${svgHeight - bottomPad}" stroke="#2c3a47" stroke-width="1" />`,
      `<text x="${x}" y="${topPad - 10}" fill="#94a3b8" font-size="10" text-anchor="middle">${t}</text>`
    );
  }

  itens.forEach((item, idx) => {
    const y = topPad + idx * rowHeight;
    const barY = y + 6;
    const barH = 18;
    const maxChars = isMobile ? 20 : 36;
    const nomeCurto =
      item.disc.nome.length > maxChars
        ? item.disc.nome.slice(0, maxChars - 1) + "…"
        : item.disc.nome;
    const labelTxt = `${String(item.disc.id).padStart(2, "0")}. ${nomeCurto}`;

    const isSelected = estado.barraSelecionadaId === item.disc.id;
    const valor = item.media;
    const barW = valor === null ? 4 : Math.max(4, (valor / 10) * chartWidth);
    const fillCor = valor === null ? "#334155" : valor >= 7 ? "#22c55e" : "#ef4444";
    const valorLabel = valor === null ? "--" : valor.toFixed(estado.decimais);

    svgParts.push(`
      <g class="barra-row ${isSelected ? "selecionada" : ""}" data-disc-id="${item.disc.id}">
        <rect class="barra-bg-hover" x="0" y="${y}" width="${svgWidth}" height="${rowHeight}" fill="transparent" />
        <text x="${leftMargin - 8}" y="${y + 19}" fill="${isSelected ? "#f59e0b" : "#e2e8f0"}" font-size="${isMobile ? 10.5 : 11.5}" font-weight="${isSelected ? "700" : "500"}" text-anchor="end">
          ${labelTxt}
        </text>
        <rect x="${leftMargin}" y="${barY}" width="${chartWidth}" height="${barH}" rx="4" fill="#0f1419" />
        <rect x="${leftMargin}" y="${barY}" width="${barW}" height="${barH}" rx="4" fill="${fillCor}" />
        <text x="${leftMargin + chartWidth + 6}" y="${y + 19}" fill="${valor === null ? "#64748b" : "#f8fafc"}" font-size="11" font-weight="700">
          ${valorLabel}
        </text>
      </g>
    `);
  });

  if (mediaGeral !== null) {
    const xMedia = leftMargin + (mediaGeral / 10) * chartWidth;
    svgParts.push(
      `<line x1="${xMedia}" y1="${topPad - 6}" x2="${xMedia}" y2="${svgHeight - bottomPad}" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4 3" />`
    );
  }

  svgParts.push(`</svg>`);
  host.innerHTML = svgParts.join("");

  host.querySelectorAll(".barra-row").forEach((row) => {
    row.addEventListener("click", () => {
      const id = Number(row.getAttribute("data-disc-id"));
      estado.barraSelecionadaId = id;
      atualizarDetalheBarraSelecionada(id);
      renderizarGraficoMaterias();
    });
  });

  if (estado.barraSelecionadaId) {
    atualizarDetalheBarraSelecionada(estado.barraSelecionadaId);
  }
}

function atualizarDetalheBarraSelecionada(discId) {
  const aluno = obterAlunoAtivo();
  const box = document.getElementById("detalheBarraSelecionada");
  const disc = DISCIPLINAS.find((d) => d.id === discId);
  if (!disc || disc.tipo === "conceito") return;

  const reg = obterRegistroDisciplina(aluno, disc);
  const media = calcularMediaDisciplina(aluno, disc);
  const notasTxt = reg.vas
    .map((v, i) => {
      const prefix = disc.vas === 1 ? "VA" : `VA${i + 1}`;
      return `${prefix}: ${typeof v === "number" ? v.toFixed(2) : "Pendente"}`;
    })
    .join(" · ");

  box.innerHTML = `
    <strong>#${String(disc.id).padStart(2, "0")} ${disc.nome}</strong> (${aluno.nome})<br/>
    Média atual: <strong>${media === null ? "--" : media.toFixed(estado.decimais)}</strong> &nbsp;|&nbsp; ${notasTxt}
  `;
}

function renderizarRankingTurma() {
  const ranking = calcularRankingTurma();
  const comNota = ranking.filter((r) => r.stats.mediaGeral !== null);
  const mediaTurma =
    comNota.length > 0
      ? comNota.reduce((acc, r) => acc + r.stats.mediaGeral, 0) / comNota.length
      : null;

  document.getElementById("kpiMediaTurma").textContent =
    mediaTurma === null ? "--" : mediaTurma.toFixed(estado.decimais);
  document.getElementById("kpiAlunosComNota").textContent = `${comNota.length}/${TOTAL_ALUNOS}`;
  document.getElementById("subtituloRanking").textContent =
    estado.modo === "VA"
      ? "Critério atual: Média por VA (49) — toque em uma barra para ver detalhes"
      : "Critério atual: Média por Disciplina (38) — toque em uma barra para ver detalhes";

  const host = document.getElementById("containerSvgRanking");
  const isMobile = window.innerWidth < 640;
  const rowHeight = 32;
  const topPad = 24;
  const bottomPad = 24;
  const leftMargin = isMobile ? 148 : 220;
  const rightMargin = 52;
  const svgWidth = Math.max(host.clientWidth || 340, isMobile ? 340 : 680);
  const chartWidth = Math.max(110, svgWidth - leftMargin - rightMargin);
  const svgHeight = topPad + ranking.length * rowHeight + bottomPad;

  let svgParts = [
    `<svg width="100%" height="${svgHeight}" viewBox="0 0 ${svgWidth} ${svgHeight}" xmlns="http://www.w3.org/2000/svg">`
  ];

  for (const t of [0, 5, 7, 10]) {
    const x = leftMargin + (t / 10) * chartWidth;
    svgParts.push(
      `<line x1="${x}" y1="${topPad - 6}" x2="${x}" y2="${svgHeight - bottomPad}" stroke="#2c3a47" stroke-width="1" />`,
      `<text x="${x}" y="${topPad - 10}" fill="#94a3b8" font-size="10" text-anchor="middle">${t}</text>`
    );
  }

  ranking.forEach((item) => {
    const idx = ranking.indexOf(item);
    const y = topPad + idx * rowHeight;
    const barY = y + 6;
    const barH = 18;
    const posLabel = item.posicao ? `${item.posicao}º` : "—";
    const maxChars = isMobile ? 16 : 26;
    const nomeCurto =
      item.aluno.nome.length > maxChars
        ? item.aluno.nome.slice(0, maxChars - 1) + "…"
        : item.aluno.nome;
    const labelTxt = `${posLabel} ${nomeCurto}`;

    const isSelected = estado.rankingSelecionadoId === item.aluno.id;
    const valor = item.stats.mediaGeral;
    const barW = valor === null ? 4 : Math.max(4, (valor / 10) * chartWidth);
    const fillCor =
      valor === null
        ? "#334155"
        : item.posicao === 1
        ? "#eab308"
        : valor >= 7
        ? "#22c55e"
        : "#ef4444";
    const valorLabel = valor === null ? "--" : valor.toFixed(estado.decimais);

    svgParts.push(`
      <g class="barra-row ${isSelected ? "selecionada" : ""}" data-aluno-id="${item.aluno.id}">
        <rect class="barra-bg-hover" x="0" y="${y}" width="${svgWidth}" height="${rowHeight}" fill="transparent" />
        <text x="${leftMargin - 8}" y="${y + 19}" fill="${isSelected || item.aluno.id === estado.alunoAtivoId ? "#38bdf8" : "#e2e8f0"}" font-size="${isMobile ? 10.5 : 11.5}" font-weight="${isSelected || item.posicao === 1 ? "700" : "500"}" text-anchor="end">
          ${labelTxt}
        </text>
        <rect x="${leftMargin}" y="${barY}" width="${chartWidth}" height="${barH}" rx="4" fill="#0f1419" />
        <rect x="${leftMargin}" y="${barY}" width="${barW}" height="${barH}" rx="4" fill="${fillCor}" />
        <text x="${leftMargin + chartWidth + 6}" y="${y + 19}" fill="${valor === null ? "#64748b" : "#f8fafc"}" font-size="11" font-weight="700">
          ${valorLabel}
        </text>
      </g>
    `);
  });

  if (mediaTurma !== null) {
    const xMedia = leftMargin + (mediaTurma / 10) * chartWidth;
    svgParts.push(
      `<line x1="${xMedia}" y1="${topPad - 6}" x2="${xMedia}" y2="${svgHeight - bottomPad}" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4 3" />`
    );
  }

  svgParts.push(`</svg>`);
  host.innerHTML = svgParts.join("");

  host.querySelectorAll(".barra-row").forEach((row) => {
    row.addEventListener("click", () => {
      const id = Number(row.getAttribute("data-aluno-id"));
      estado.rankingSelecionadoId = id;
      atualizarDetalheRankingSelecionado(id, ranking);
      renderizarRankingTurma();
    });
  });

  if (estado.rankingSelecionadoId) {
    atualizarDetalheRankingSelecionado(estado.rankingSelecionadoId, ranking);
  }

  const tbody = document.getElementById("tbodyRanking");
  tbody.innerHTML = "";
  for (const item of ranking) {
    const tr = document.createElement("tr");
    if (item.aluno.id === estado.alunoAtivoId) {
      tr.className = "linha-ativa";
    }

    const posTexto = item.posicao ? `${item.posicao}º` : "—";
    const posCls = item.posicao === 1 ? "pos-badge ouro" : "pos-badge";
    const mediaTxt =
      item.stats.mediaGeral === null ? "--" : item.stats.mediaGeral.toFixed(estado.decimais);

    const tdPos = document.createElement("td");
    tdPos.innerHTML = `<span class="${posCls}">${posTexto}</span>`;

    const tdNome = document.createElement("td");
    const inputNome = document.createElement("input");
    inputNome.type = "text";
    inputNome.className = "input-nome-ranking";
    inputNome.value = item.aluno.nome;
    inputNome.addEventListener("change", (e) => {
      const novo = e.target.value.trim();
      item.aluno.nome = novo || `Aluno ${String(item.aluno.id).padStart(2, "0")}`;
      salvarEstado();
      renderizarSelectAlunos();
      atualizarResumoTopo();
      renderizarRankingTurma();
    });
    tdNome.appendChild(inputNome);

    const tdMedia = document.createElement("td");
    tdMedia.style.fontWeight = "800";
    tdMedia.style.color =
      item.stats.mediaGeral === null
        ? "#94a3b8"
        : item.stats.mediaGeral >= 7
        ? "#22c55e"
        : "#ef4444";
    tdMedia.textContent = mediaTxt;

    const tdVAs = document.createElement("td");
    tdVAs.textContent = `${item.stats.vasFeitas}/49`;

    const tdEst = document.createElement("td");
    tdEst.textContent = `${item.stats.estagiosAptos}/6 Aptos`;

    const tdAcao = document.createElement("td");
    const btnAbrir = document.createElement("button");
    btnAbrir.type = "button";
    btnAbrir.className = "btn-abrir-aluno";
    btnAbrir.textContent = "Abrir";
    btnAbrir.addEventListener("click", () => {
      estado.alunoAtivoId = item.aluno.id;
      salvarEstado();
      renderizarSelectAlunos();
      alternarAba("disciplinas");
      renderizarTudo();
    });
    tdAcao.appendChild(btnAbrir);

    tr.appendChild(tdPos);
    tr.appendChild(tdNome);
    tr.appendChild(tdMedia);
    tr.appendChild(tdVAs);
    tr.appendChild(tdEst);
    tr.appendChild(tdAcao);
    tbody.appendChild(tr);
  }
}

function atualizarDetalheRankingSelecionado(alunoId, ranking) {
  const box = document.getElementById("detalheRankingSelecionado");
  const item = ranking.find((r) => r.aluno.id === alunoId);
  if (!item) return;

  const posTxt = item.posicao ? `${item.posicao}º lugar` : "Sem notas lançadas";
  const mediaTxt =
    item.stats.mediaGeral === null ? "--" : item.stats.mediaGeral.toFixed(estado.decimais);

  box.innerHTML = `
    <strong>${item.aluno.nome}</strong> — ${posTxt}<br/>
    Média: <strong>${mediaTxt}</strong> &nbsp;|&nbsp;
    VAs lançadas: <strong>${item.stats.vasFeitas}/49</strong> &nbsp;|&nbsp;
    Pendentes: <strong>${item.stats.vasFaltantes} VAs</strong> e <strong>${item.stats.estagiosPendentes} estágios</strong>
  `;
}

function alternarAba(novaAba) {
  estado.abaAtiva = novaAba;
  document.querySelectorAll(".aba-btn").forEach((btn) => {
    btn.classList.toggle("ativa", btn.dataset.aba === novaAba);
  });

  document.getElementById("viewDisciplinas").classList.toggle("oculto", novaAba !== "disciplinas");
  document.getElementById("viewPendentes").classList.toggle("oculto", novaAba !== "pendentes");
  document.getElementById("viewGrafico").classList.toggle("oculto", novaAba !== "grafico");
  document.getElementById("viewRanking").classList.toggle("oculto", novaAba !== "ranking");

  if (novaAba === "grafico") renderizarGraficoMaterias();
  if (novaAba === "ranking") renderizarRankingTurma();
}

function renderizarTudo() {
  atualizarResumoTopo();
  renderizarListaDisciplinas();
  renderizarListaPendentes();
  if (estado.abaAtiva === "grafico") renderizarGraficoMaterias();
  if (estado.abaAtiva === "ranking") renderizarRankingTurma();
}

function configurarEventos() {
  document.getElementById("selectAlunoAtivo").addEventListener("change", (e) => {
    estado.alunoAtivoId = Number(e.target.value);
    estado.barraSelecionadaId = null;
    salvarEstado();
    renderizarTudo();
  });

  document.getElementById("btnRenomearAluno").addEventListener("click", () => {
    const aluno = obterAlunoAtivo();
    const novoNome = prompt(`Digite o nome para ${aluno.nome}:`, aluno.nome);
    if (novoNome !== null && novoNome.trim() !== "") {
      aluno.nome = novoNome.trim();
      salvarEstado();
      renderizarSelectAlunos();
      renderizarTudo();
    }
  });

  document.getElementById("btnRankingRapido").addEventListener("click", () => {
    alternarAba("ranking");
  });

  document.querySelectorAll(".aba-btn").forEach((btn) => {
    btn.addEventListener("click", () => alternarAba(btn.dataset.aba));
  });

  document.getElementById("btnAlternarModo").addEventListener("click", () => {
    estado.modo = estado.modo === "VA" ? "DISCIPLINA" : "VA";
    salvarEstado();
    renderizarTudo();
  });

  document.getElementById("mediaDetalhe").addEventListener("click", () => {
    estado.decimais = estado.decimais === 2 ? 3 : 2;
    salvarEstado();
    renderizarTudo();
  });

  document.getElementById("campoBusca").addEventListener("input", (e) => {
    estado.busca = e.target.value;
    renderizarListaDisciplinas();
  });

  document.querySelectorAll("#chipsArea .chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("#chipsArea .chip").forEach((c) => c.classList.remove("ativo"));
      chip.classList.add("ativo");
      estado.areaFiltro = chip.dataset.area;
      renderizarListaDisciplinas();
    });
  });

  document.querySelectorAll("#chipsPendentes .chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("#chipsPendentes .chip").forEach((c) => c.classList.remove("ativo"));
      chip.classList.add("ativo");
      estado.filtroPendentes = chip.dataset.filtroPend;
      renderizarListaPendentes();
    });
  });

  document.getElementById("selectAreaGrafico").addEventListener("change", (e) => {
    estado.areaGrafico = e.target.value;
    renderizarGraficoMaterias();
  });

  document.getElementById("selectOrdemGrafico").addEventListener("change", (e) => {
    estado.ordemGrafico = e.target.value;
    renderizarGraficoMaterias();
  });

  window.addEventListener("resize", () => {
    if (estado.abaAtiva === "grafico") renderizarGraficoMaterias();
    if (estado.abaAtiva === "ranking") renderizarRankingTurma();
  });

  document.getElementById("btnLimpar").addEventListener("click", () => {
    const aluno = obterAlunoAtivo();
    if (confirm(`Deseja apagar todas as notas de "${aluno.nome}"?`)) {
      aluno.notas = {};
      salvarEstado();
      renderizarTudo();
    }
  });

  const modal = document.getElementById("modalBackup");
  const areaJson = document.getElementById("areaJson");

  document.getElementById("btnBackup").addEventListener("click", () => {
    areaJson.value = JSON.stringify({ alunos: estado.alunos }, null, 2);
    modal.classList.add("aberto");
  });

  document.getElementById("btnFecharModal").addEventListener("click", () => {
    modal.classList.remove("aberto");
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("aberto");
  });

  document.getElementById("btnExportar").addEventListener("click", () => {
    const payload = JSON.stringify({ alunos: estado.alunos }, null, 2);
    areaJson.value = payload;
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `backup-turma-cfp-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById("inputImportar").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (parsed && Array.isArray(parsed.alunos)) {
          estado.alunos = parsed.alunos;
          garantirEstruturaAlunos();
          salvarEstado();
          renderizarSelectAlunos();
          renderizarTudo();
          areaJson.value = JSON.stringify({ alunos: estado.alunos }, null, 2);
          alert("Backup da turma importado com sucesso.");
        } else if (parsed && typeof parsed.notas === "object") {
          const aluno = obterAlunoAtivo();
          aluno.notas = parsed.notas;
          salvarEstado();
          renderizarTudo();
          alert(`Notas importadas para ${aluno.nome}.`);
        }
      } catch {
        alert("Arquivo JSON inválido.");
      }
    };
    reader.readAsText(file);
  });

  document.getElementById("btnCopiarJson").addEventListener("click", () => {
    areaJson.select();
    navigator.clipboard?.writeText(areaJson.value);
  });

  document.getElementById("btnAplicarJsonTexto").addEventListener("click", () => {
    try {
      const parsed = JSON.parse(areaJson.value);
      if (parsed && Array.isArray(parsed.alunos)) {
        estado.alunos = parsed.alunos;
        garantirEstruturaAlunos();
        salvarEstado();
        renderizarSelectAlunos();
        renderizarTudo();
        modal.classList.remove("aberto");
      } else {
        alert("JSON sem o campo 'alunos'.");
      }
    } catch {
      alert("JSON inválido.");
    }
  });
}

carregarEstado();
renderizarSelectAlunos();
configurarEventos();
renderizarTudo();
