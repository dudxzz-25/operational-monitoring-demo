'use strict';

// ============================================================================
// 01 | Utilitários de acesso ao HTML e formatação
// ============================================================================
const $ = id => document.getElementById(id), nf = new Intl.NumberFormat('pt-BR'), money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

// ============================================================================
// 02 | Configuração: fontes, páginas, nomes e agrupamentos dos indicadores
// ============================================================================

const names = {
    indicadores: 'Indicadores consolidados',
    produtos: 'Produtos',
    tributacao_entrada: 'Tributação de entrada',
    tributacao_saida: 'Tributação de saída',
    precificacao: 'Precificação',
    pedidos_compra: 'Pedidos de compra',
    pedidos_compra_itens: 'Itens de compra',
    notas_entrada: 'Notas fiscais de entrada',
    bonus: 'Bônus de recebimento',
    bonus_itens: 'Itens dos bônus',
    pedidos_venda: 'Pedidos de venda',
    pedidos_venda_itens: 'Itens de venda',
    cargas: 'Carregamentos',
    faturamento: 'Faturamento',
    contas_pagar: 'Contas a pagar',
    contas_receber: 'Contas a receber',
    tesouraria: 'Tesouraria'
};

const groups = [
    ['geral', 'Visão geral', '▦', [1, 4, 5, 8, 12, 19]],
    ['cadastro', 'Cadastro e fiscal', '▤', [1, 2, 3, 11]],
    ['compras', 'Compras e recebimento', '▣', [4, 5, 6, 7, 8, 10]],
    ['comercial', 'Comercial e expedição', '⇄', [12, 14, 37, 17, 18, 19]],
    ['andamento', 'Andamento de pedidos', '≡', [20, 21, 22, 38, 23, 33]],
    ['financeiro', 'Financeiro', 'R$', [47, 48, 51, 52, 53]],
    ['fontes', 'Explorar dados', '▥', []],
    ['auditoria', 'Auditoria e critérios', '◇', []]
];

const labels = {
    1: 'Produtos cadastrados',
    2: 'Tributação de entrada cadastrada',
    3: 'Tributação de saída alterada',
    4: 'Pedidos de compra',
    5: 'Notas fiscais de entrada',
    6: 'Bônus gerados',
    7: 'Bônus conferidos (registro)',
    8: 'Bônus fechados',
    9: 'Bônus do dia aguardando fechamento',
    10: 'Bônus aguardando fechamento (acumulado)',
    11: 'Produtos com alteração no preço de tabela',
    12: 'Pedidos de venda',
    13: 'Separações iniciadas',
    14: 'Separações finalizadas',
    15: 'Pedidos com fim de conferência de item',
    16: 'Pedidos com todos os itens conferidos',
    17: 'Cargas montadas válidas',
    18: 'Pedidos vinculados a cargas do período',
    19: 'Notas faturadas (data de saída)',
    20: 'Pedidos emitidos no dia',
    21: 'Já separados',
    22: 'Todos os itens conferidos',
    23: 'Com carga válida',
    24: 'Cargas vinculadas',
    25: 'Bloqueados',
    26: 'Pendentes',
    27: 'Aguardando separação',
    28: 'Em separação',
    29: 'Aguardando conferência',
    30: 'Checkout sem fim',
    31: 'Checkout concluído / aguardando carga',
    32: 'Montados / aguardando faturamento',
    33: 'Faturados',
    34: 'Situação a validar',
    35: 'Última alteração de novos cadastros',
    36: 'Checkouts iniciados',
    37: 'Checkouts finalizados',
    38: 'Checkout finalizado',
    39: 'Pedidos faturados no período',
    40: 'Notas com autorização SEFAZ registrada',
    41: 'Saída de veículo registrada (a validar)',
    42: 'Retorno registrado (a validar)',
    43: 'Fechamento de carga registrado (a validar)',
    44: 'Conferência parcial de itens',
    45: 'Checkout concluído sem todos os itens marcados',
    46: 'Faturados sem checkout finalizado',
    47: 'Lançamentos a pagar gerados',
    48: 'Pagamentos registrados',
    49: 'Contas a pagar em aberto',
    50: 'Contas a pagar vencidas',
    51: 'Títulos a receber registrados',
    52: 'Recebimentos registrados',
    53: 'Baixas registradas',
    54: 'Contas a receber em aberto',
    55: 'Contas a receber vencidas',
    56: 'A receber — outras filiais',
    57: 'A pagar — outras filiais',
    58: 'Movimentações tipo C',
    59: 'Movimentações tipo D',
    60: 'Conciliações registradas',
    61: 'Movimentações sem data de conciliação',
    62: 'Cargas montadas — critério original',
    63: 'Lançamentos a pagar cancelados',
    64: 'Títulos a receber cancelados'
};

const sections = {
    cadastro: [['Cadastro e mix', [35, 70, 71]], ['Pendências fiscais', [65, 66, 67]]],
    compras: [['Recebimento e pendências', [9, 68, 69]]],
    comercial: [['Separação e conferência', [13, 15, 16]], ['Checkout e faturamento', [36, 39, 40]]],
    andamento: [
        ['Situações iniciais', [25, 26, 27, 28, 29]],
        ['Situações posteriores', [30, 31, 32, 33, 34]],
        ['Cargas e conferência', [24, 44]]
    ],
    financeiro: [
        ['Contas a pagar', [49, 50, 57, 63]],
        ['Contas a receber', [54, 55, 56, 64]],
        ['Tesouraria e conciliação', [58, 59, 60, 61]]
    ],
    auditoria: [
        ['Conferência e inconsistências', [34, 44, 45, 46]],
        ['Expedição — campos e critérios a confirmar', [41, 42, 43, 62]],
        ['Cadastro e fiscal — ressalvas', [7, 14, 15, 16, 35]]
    ]
};
const embed = document.body.classList.contains('intranet');

const execSections = [
    ['Cadastro e fiscal', [1, 2, 65, 66, 3, 67]],
    ['Compras e recebimento', [4, 5, 6, 7, 8, 68, 10, 69]],
    ['Comercial e expedição', [11, 12, 14, 15, 19, 62]],
    ['Financeiro', [49, 50, 54, 55]],
    ['Status do mix', [70, 71]]
];
Object.assign(labels, {
    65: 'Combinações fiscais de entrada sem figura',
    66: 'Produtos sem cenário de entrada',
    67: 'Produtos sem tributação de saída (Unidade A)',
    68: 'Bônus aguardando conferência (critério demonstrativo)',
    69: 'Produtos nos bônus fechados',
    70: 'Total de produtos ativos de revenda',
    71: 'Produtos com estoque físico (Unidade A)'
});

// ============================================================================
// 03 | Filtro de período e indicadores exibidos
// ============================================================================
const allInd = id => state.inds.find(r => +r.ORDEM === id);
const metricFor = id => {
    const r = allInd(id);
    return r && state.group === 'geral' && state.periodRows?.[id] ? { ...r, ...state.periodRows[id] } : r;
};

function periodDetail(r) {
    return r.PERIODO ? { inicioEvento: state.periodStart, fimEvento: state.periodEnd } : {};
}
let periodToken = 0;

async function carregarPeriodo(duranteCarga = false) {
    const token = ++periodToken, lot = state.lot, end = state.periodEnd, start = state.periodStart;
    state.periodRows = {};
    state.periodError = false;
    state.periodLoading = false;
    const reference = $('day').value;
    // Os dois limites são independentes da fotografia, mas não podem avançar além dela.
    for (const id of ['periodo-inicio', 'periodo-fim']) {
        const input = $(id);
        input.max = reference;
        if (!input.value || input.value > reference) input.value = reference;
    }
    if (!start || !end || start > end || end > reference) {
        state.periodStart = null;
        state.periodEnd = null;
        $('periodo-nota').textContent = 'Movimentações na data de referência; posições vinculadas à fotografia.';
        render();
        return;
    }
    state.periodLoading = true;
    $('periodo-nota').textContent = 'Calculando registros do intervalo...';
    render();
    try {
        const a = await api('/api/periodo', { lote: lot, inicio_evento: start, fim_evento: end });
        if (token !== periodToken || lot !== state.lot)
            return;
        state.periodLoading = false;
        state.periodRows = Object.fromEntries(a.registros.map(r => [+r.ORDEM, r]));
        $('periodo-nota').textContent = datefmt(start) + ' a ' + datefmt(end) + ' · Eventos localizados na fotografia (retrospectivo); posições e saldos não são somados.';
        render();
    }
    catch (e) {
        if (token === periodToken && lot === state.lot) {
            // O lote diário pode ser substituído entre a leitura do catálogo e a consulta.
            // Durante a carga, o controlador repete todas as leituras no novo lote.
            if (e.snapshotExpired && duranteCarga) throw e;
            if (e.snapshotExpired) {
                $('periodo-nota').textContent = 'Fotografia atualizada. Reconsultando o mesmo intervalo...';
                await load(true);
                return;
            }
            state.periodRows = {};
            state.periodLoading = false;
            state.periodError = true;
            $('periodo-nota').textContent = 'Período indisponível: ' + e.message + ' · Exibindo a data de referência.';
            render();
        }
    }
}

// ============================================================================
// 04 | Estado da aplicação e funções auxiliares
// ============================================================================
const labelOf = r => labels[+r.ORDEM] || r.PROCESSO;

const state = {
    group: 'geral',
    catalog: null,
    lot: null,
    inds: [],
    sources: {},
    detail: null,
    offset: 0,
    limit: 50,
    q: '',
    periodStart: null,
    periodEnd: null,
    generation: 0,
    detailGeneration: 0,
    captureSelection: new Set(['topo', 'fiscal', 'compras', 'comercial', 'mix']),
    overviewSelection: new Set(['topo', 'fiscal', 'compras', 'comercial', 'financeiro', 'mix']),
    overviewTrend: true,
    overviewCharts: new Set(['fiscal', 'compras', 'comercial', 'mix']),
    captureCharts: new Set(),
    collapsedSections: new Set(),
    analysisCollapsed: false
};

function el(tag, cls, text) {
    const x = document.createElement(tag);
    if (cls)
        x.className = cls;
    if (text !== undefined)
        x.textContent = text;
    return x;
}

function append(parent, ...nodes) {
    parent.append(...nodes);
    return parent;
}

function button(text, fn, cls = 'secondary') {
    const b = el('button', cls, text);
    b.type = 'button';
    b.addEventListener('click', fn);
    return b;
}

function datefmt(s) {
    return s ? String(s).slice(0, 10).split('-').reverse().join('/') : '—';
}

function stamp(s) {
    if (!s)
        return '—';
    const d = new Date(s);
    return isNaN(d) ? s : d.toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' });
}
const num = v => v === '' || v == null ? '—' : nf.format(Number(v));
const has = v => v !== null && v !== undefined && v !== '';

function title(s) {
    return String(s || '').replaceAll('_', ' ');
}

async function api(path, params = {}) { return monitorDemo.request(path, params, labels, names); }

function notice(s, error = false) {
    $('notice').textContent = s;
    $('notice').className = 'notice' + (error ? ' error' : '');
    if (state.captureMode) updateCaptureMode();
}

function fail(e) {
    notice('Falha: ' + e.message, true);
    $('connection').textContent = 'Verificar conexão';
}

// ============================================================================
// 05 | Navegação, catálogo, conexão e atualização automática
// ============================================================================

function nav() {
    if (embed)
        return;
    $('nav').replaceChildren(...groups.map(g => {
        let b = button('', () => {
            state.group = g[0];
            closeDetail();
            render();
            window.scrollTo(0, 0);
            setupTrend();
            if (state.history)
                drawTrend();
            else if (!['fontes', 'auditoria'].includes(state.group))
                loadTrend();
        }, state.group === g[0] ? 'active' : '');
        const icon = el('span', 'navicon', g[2]);
        icon.setAttribute('aria-hidden', 'true');
        b.setAttribute('aria-label', g[1]);
        b.title = g[1];
        if (state.group === g[0]) b.setAttribute('aria-current', 'page');
        append(b, icon, el('span', 'nav-label', g[1]));
        return b;
    }));
}

function fillLots(preferred) {
    let d = $('day').value;
    let lots = state.catalog.lotes.filter(x => x.dia_referencia === d);
    $('lot').replaceChildren(...lots.map(x => {
        let o = el('option', '', stamp(x.extraido_em));
        o.value = x.lote;
        return o;
    }));
    if (lots.some(x => x.lote === preferred))
        $('lot').value = preferred;
}
let refreshing = false;

function freshness(c) {
    $('freshness').textContent = 'Lote demonstrativo · ' + datefmt(c.atual.dia_referencia);
    $('freshness').className = '';
    updateCaptureMode();
}

async function refresh(initial = false, automatic = false) {
    if (refreshing)
        return;
    refreshing = true;
    const old = state.lot;
    try {
        if (automatic) {
            const status = await api('/api/status');
            freshness(status);
            $('connection').textContent = '● Base fictícia';
            if (!$('live').checked || (state.detail && (state.group !== 'fontes' || state.detail.kind !== 'fonte' || !$('row-info').hidden || state.q || state.sortField || state.searchField || state.offset)) || (old === status.atual.lote && !state.periodError)) {
                if (state.detail && $('live').checked && old !== status.atual.lote)
                    $('freshness').textContent = 'Novo lote disponível; feche o detalhe para acompanhar.';
                return;
            }
        }
        const c = await api('/api/lotes');
        freshness(c);
        state.catalog = c;
        const selectedDay = $('day').value;
        const days = Object.keys(c.por_data).sort().reverse();
        $('day').replaceChildren(...days.map(d => {
            let o = el('option', '', datefmt(d));
            o.value = d;
            return o;
        }));
        const prev = old && c.lotes.find(x => x.lote === old);
        const follow = initial || $('live').checked || !c.por_data[selectedDay];
        $('day').value = follow ? c.atual.dia_referencia : selectedDay;
        fillLots(follow ? c.atual.lote : (prev ? old : c.por_data[selectedDay].lote));
        await load();
    }
    catch (e) {
        fail(e);
    }
    finally {
        refreshing = false;
    }
}

// Atualiza a seleção para a versão mais recente da MESMA data, sem perder o intervalo.
async function renovarLoteDoDia(dia, gen) {
    const c = await api('/api/lotes');
    if (gen !== state.generation) return false;
    if (!c.por_data[dia]) throw new Error('A data selecionada não está mais disponível.');
    state.catalog = c;
    freshness(c);
    const days = Object.keys(c.por_data).sort().reverse();
    $('day').replaceChildren(...days.map(d => {
        const o = el('option', '', datefmt(d));
        o.value = d;
        return o;
    }));
    $('day').value = dia;
    fillLots(c.por_data[dia].lote);
    return true;
}

async function load(renovar = false) {
    const gen = ++state.generation;
    ++periodToken; // Invalida respostas de períodos consultados na carga anterior.
    closeDetail();
    const dia = $('day').value;
    // Até duas novas tentativas, exclusivamente se a fotografia foi substituída.
    for (let tentativa = 0; tentativa < 3; tentativa++) {
        try {
            if (renovar || tentativa > 0) {
                if (!await renovarLoteDoDia(dia, gen)) return;
            }
            const lot = $('lot').value;
            if (!lot || gen !== state.generation) return;
            notice('Carregando fotografia selecionada...');
            const [a, b, c] = await Promise.all([
                api('/api/dados', { fonte: 'indicadores', limite: 64, lote: lot }),
                api('/api/fontes', { lote: lot }),
                api('/api/resumo', { lote: lot })
            ]);
            if (gen !== state.generation) return;
            state.lot = lot;
            state.history = null;
            state.periodRows = {};
            state.inds = [...a.registros, ...c.registros];
            state.sources = b.fontes;
            $('connection').textContent = '● Base fictícia';
            $('timestamp').textContent = 'Extraído em ' + stamp(a.lote.extraido_em);
            notice('DADOS FICTÍCIOS • Referência: ' + datefmt(a.lote.dia_referencia) + ' • Fotografia de ' + stamp(a.lote.extraido_em) + ' • Pendências e situações representam a posição observada na extração, não necessariamente no dia de referência.');
            setupTrend();
            // Aguarda o cálculo do período antes de concluir a atualização.
            await carregarPeriodo(true);
            if (gen !== state.generation) return;
            loadTrend();
            return;
        } catch (e) {
            if (gen !== state.generation) return;
            if (e.snapshotExpired && tentativa < 2) {
                notice('Fotografia substituída. Atualizando os dados e mantendo o período...');
                continue;
            }
            if (state.periodStart && state.periodEnd) {
                state.periodRows = {};
                state.periodLoading = false;
                state.periodError = true;
                $('periodo-nota').textContent = 'Período indisponível: ' + e.message + ' · Recarregue o painel.';
                render();
            }
            fail(e);
            return;
        }
    }
}

// ============================================================================
// 06 | Rotinas, componentes visuais e renderização das páginas
// ============================================================================
// Rotinas de origem: metadados dos indicadores, com referências do comunicado claramente qualificadas.

function rotinaText(r) { return 'Indicador demo · ' + String(r.ORDEM).padStart(2, '0'); }

// Resumo executivo: rótulos curtos apenas na superfície do cartão.
// O detalhe usa o nome completo, as rotinas de origem e os mesmos filtros.
const executiveLabels = {
    1: 'Produtos cadastrados', 4: 'Pedidos de compra',
    5: 'Notas de entrada', 8: 'Bônus fechados',
    12: 'Pedidos de venda', 19: 'Notas faturadas',
    2: 'Trib. entrada cadastrada', 65: 'Combinações sem figura',
    66: 'Produtos sem cenário de entrada', 3: 'Trib. saída alterada',
    67: 'Sem trib. saída (Unidade A)',
    6: 'Bônus gerados', 7: 'Bônus conferidos',
    68: 'Aguardando conferência', 10: 'Aguardando fechamento',
    69: 'Produtos nos bônus fechados',
    11: 'Produtos com preço de tabela alterado', 14: 'Separações finalizadas',
    15: 'Pedidos com fim de conferência de item', 62: 'Cargas montadas',
    49: 'A pagar em aberto', 50: 'A pagar vencidas',
    54: 'A receber em aberto', 55: 'A receber vencidas',
    70: 'Ativos de revenda', 71: 'Produtos com estoque físico (Unidade A)'
};

// Ícones vetoriais locais: nenhum CDN, biblioteca ou acesso externo.
const executiveIcons = {
    package: ['M3 7l9-5 9 5v10l-9 5-9-5z', 'M3 7l9 5 9-5M12 12v10M7.5 4.5l9 5'],
    cart: ['M2 3h3l3 13h11l3-10H6', 'M9 21h.01M19 21h.01'],
    document: ['M6 2h8l4 4v16H6zM14 2v5h4M9 12h6M9 16h6'],
    gift: ['M3 8h18v4H3zM5 12h14v10H5zM12 8v14', 'M12 8C5 8 5 1 9 3c2 1 3 5 3 5s1-4 3-5c4-2 4 5-3 5'],
    truck: ['M2 5h13v12H2zM15 9h4l3 4v4h-7', 'M5 19a2 2 0 1 0 4 0 2 2 0 1 0-4 0M16 19a2 2 0 1 0 4 0 2 2 0 1 0-4 0'],
    check: ['M5 3h14v18H5zM8 12l3 3 5-6'],
    tag: ['M3 4h9l9 9-8 8-10-10zM7 8h.01'],
    money: ['M3 5h18v14H3zM7 12h.01M17 12h.01', 'M12 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6'],
    chart: ['M3 21h18M5 17v-5h3v5zM11 17V8h3v9zM17 17V3h3v14z'],
    layers: ['M12 3l10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5'],
    clock: ['M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20M12 6v6l4 2'],
    alert: ['M12 3L2 21h20zM12 9v5M12 17h.01']
};
const executiveIconById = {1:'package',4:'cart',5:'document',8:'gift',12:'cart',19:'check',2:'document',65:'layers',66:'package',3:'tag',67:'document',6:'gift',7:'check',68:'clock',10:'clock',69:'package',11:'tag',14:'layers',15:'check',17:'truck',62:'truck',49:'money',50:'clock',54:'money',55:'clock',70:'package',71:'layers'};

function executiveIcon(name) {
    const svg = svgEl('svg', {viewBox:'0 0 24 24', fill:'none', stroke:'currentColor', 'stroke-width':1.65, 'stroke-linecap':'round', 'stroke-linejoin':'round', 'aria-hidden':'true', focusable:'false'});
    for (const d of executiveIcons[name] || executiveIcons.document)
        svg.append(svgEl('path', {d}));
    return svg;
}

// Abreviação visual; o texto completo permanece no título e no detalhamento.
function executiveRoutine(r) { return rotinaText(r); }

function executiveCard(r, major = false) {
    const id = +r.ORDEM;
    const b = button('', () => openDetail({kind:'indicador', id, title:labelOf(r), ...periodDetail(r)}), 'executive-card' + (major ? ' executive-major' : '') + (has(r.VALOR_RS) ? ' executive-money' : ''));
    b.dataset.indicator = String(id);
    const unavailable = r.DISPONIVEL === false || !has(r.QUANTIDADE);
    const value = unavailable ? 'Não disponível' : has(r.VALOR_RS) ? money.format(Number(r.VALOR_RS)) : num(r.QUANTIDADE);
    const routine = executiveRoutine(r);
    const meta = [labelOf(r), value, r.UNIDADE, r.TIPO_ANALISE, rotinaText(r), r.PERIODO ? 'Eventos localizados no intervalo' : '', 'Clique para consultar os registros completos'].filter(Boolean).join(' · ');
    b.title = meta;
    b.setAttribute('aria-label', meta);
    const top = el('span', 'executive-card-top');
    const icon = el('span', 'executive-icon');
    icon.append(executiveIcon(executiveIconById[id]));
    append(top, icon, el('span', 'executive-chevron', '›'));
    append(b, top, el('span', 'executive-label', executiveLabels[id] || labelOf(r)), el('strong', 'executive-value' + (unavailable ? ' unavailable' : ''), value));
    const foot = el('span', 'executive-foot');
    append(foot, el('span', 'executive-routine', routine));
    if (!unavailable && has(r.VALOR_RS)) foot.append(el('span', 'executive-count', num(r.QUANTIDADE) + ' ' + String(r.UNIDADE || '').toLowerCase()));
    b.append(foot);
    // Cores por natureza da informação, nunca por criticidade ou valor.
    if ([65,66,67].includes(id)) b.classList.add('category-fiscal');
    if ([68,10].includes(id)) b.classList.add('category-progress');
    if ([49,50,54,55].includes(id)) b.classList.add('category-finance');
    return b;
}

function executiveSection(name, ids, key, icon) {
    const p = el('section', 'executive-section executive-' + key);
    p.dataset.captureGroup = key;
    const h = el('div', 'executive-section-head');
    const toggle = button('', () => {
        if (state.captureMode) return;
        if (state.collapsedSections.has(key)) state.collapsedSections.delete(key);
        else state.collapsedSections.add(key);
        saveVisualPreferences();
        applyCaptureSelection();
    }, 'section-collapse');
    toggle.setAttribute('aria-controls', 'tiles-' + key);
    append(toggle, executiveIcon(icon), el('h2', '', name), el('span', 'collapse-indicator', '−'));
    h.append(toggle);
    p.append(h);
    const row = el('div', 'executive-tiles');
    row.id = 'tiles-' + key;
    for (const id of ids) {
        const r = metricFor(id);
        if (r) row.append(executiveCard(r));
    }
    p.append(row);
    return p;
}

function renderExecutive(root, secondary) {
    const majorIds = [1,4,5,8,12,19];
    const majors = el('div', 'executive-majors');
    for (const id of majorIds) {
        const r = metricFor(id);
        if (r) majors.append(executiveCard(r, true));
    }
    root.append(majors);
    const grid = el('div', 'executive-sections');
    const styles = [['fiscal','tag'],['compras','cart'],['comercial','truck'],['financeiro','money'],['mix','chart']];
    execSections.forEach(([name, ids], i) => grid.append(executiveSection(name, ids.filter(id => !majorIds.includes(id)), ...styles[i])));
    secondary.append(grid);
    const legend = el('div','executive-legend','Clique em qualquer cartão para ver os registros e critérios. * Referência ou rotina/critério a confirmar. Estoques, pendências e saldos: posição da fotografia. Valores financeiros nominais.');
    secondary.append(legend);
    renderOperationalCharts();
    applyCaptureSelection();
}

function compactGrid(items, executive = false) {
    const grid = el('div', 'compact-grid' + (executive ? ' executive-grid' : ''));
    const active = items.map(([n, ids]) => [n, ids.filter(id => metricFor(id))]).filter(x => x[1].length);
    for (let i = 0; i < active.length; i++) {
        const [name, ids] = active[i], p = compact(name, ids);
        if (i === active.length - 1 && active.length % 2 === 1)
            p.classList.add(executive ? 'solo-mix' : 'solo-wide');
        grid.append(p);
    }
    return grid;
}

function card(r) {
    const b = button('', () => openDetail({ kind: 'indicador', id: r.ORDEM, title: r.PROCESSO, ...periodDetail(r) }), 'kpi' + (/PENDENCIA|SALDO|SITUACAO ATUAL|AUDITORIA/.test(r.TIPO_ANALISE) ? ' pending' : ''));
    append(b, el('span', 'label', labelOf(r)), el('span', 'number', num(r.QUANTIDADE)), el('span', 'unit', r.UNIDADE));
    if (has(r.VALOR_RS))
        b.append(el('span', 'money', money.format(Number(r.VALOR_RS)) + ' · valor informado'));
    const v = r.PERIODO ? 'Eventos localizados no intervalo' : deltaFor(r);
    if (v)
        b.append(el('span', 'delta', v));
    const h = el('span', 'hint');
    append(h, el('span', '', rotinaText(r)), el('span', '', 'Detalhes ›'));
    b.append(h);
    return b;
}

function compact(label, ids) {
    const panel = el('section', 'panel compact');
    const head = el('div', 'panel-title');
    append(head, el('h2', '', label), el('small', '', ids.length + ' indicadores'));
    panel.append(head);
    for (const id of ids) {
        const r = metricFor(id);
        if (!r)
            continue;
        const b = button('', () => openDetail({ kind: 'indicador', id, title: labelOf(r), ...periodDetail(r) }), 'compact-row');
        const t = el('span', 'compact-label');
        append(t, el('strong', '', labelOf(r)), el('small', '', r.PERIODO ? 'Eventos localizados no intervalo' : r.COMPLEMENTAR ? (r.DISPONIVEL === false ? 'Fonte complementar necessária' : ([68, 69].includes(+r.ORDEM) ? 'Critério a confirmar' : 'Posição da fotografia')) : r.UNIDADE + ' · ' + r.TIPO_ANALISE), el('small', 'routine', rotinaText(r)));
        append(b, t, el('strong', 'compact-number', r.DISPONIVEL === false ? 'Não disponível' : has(r.VALOR_RS) ? money.format(Number(r.VALOR_RS)) + ' · ' + num(r.QUANTIDADE) : num(r.QUANTIDADE)), el('span', 'arrow', '›'));
        panel.append(b);
    }
    return panel;
}

function flow() {
    const p = el('section', 'panel');
    append(p, el('h2', '', 'Acompanhamento dos pedidos do dia'), el('p', '', 'Acompanhe as etapas alcançadas pelos pedidos emitidos na data selecionada, até o horário da extração. Os totais não representam conversão diária nem uma sequência obrigatória.'));
    const row = el('div', 'flow');
    for (const id of [20, 21, 38, 23, 33]) {
        const r = allInd(id);
        if (!r)
            continue;
        const b = button('', () => openDetail({ kind: 'indicador', id, title: labelOf(r) }), 'flow-step');
        append(b, el('small', '', labelOf(r)), el('strong', '', num(r.QUANTIDADE)), el('small', 'routine', rotinaText(r)));
        row.append(b);
    }
    p.append(row);
    return p;
}

// ============================================================================
// V0.14 | Gráficos operacionais. Somente indicadores já presentes na API local.
// Nenhuma soma de unidades diferentes, conversão entre etapas ou meta inferida.
// ============================================================================
const operationalCharts = [
    {key:'fiscal', title:'Cadastro e fiscal', subtitle:'Pendências por critério · unidades independentes', color:'fiscal', items:[
        [65,'Sem figura','combinações'], [66,'Sem cenário','produtos'], [67,'Sem trib. saída','registros']]},
    {key:'compras', title:'Compras e recebimento', subtitle:'Bônus em andamento · posição da fotografia', color:'progress', items:[
        [68,'Aguard. conferência','bônus'], [10,'Aguard. fechamento','bônus']]},
    {key:'comercial', title:'Comercial e expedição', subtitle:'Pedidos emitidos na data da fotografia · etapas selecionadas', color:'progress', snapshotOnly:true, items:[
        [27,'Aguard. separação','pedidos'], [28,'Em separação','pedidos'], [29,'Aguard. conferência','pedidos'],
        [30,'Checkout sem fim','pedidos'], [31,'Aguard. carga','pedidos']]},
    {key:'mix', title:'Status do mix', subtitle:'Produtos ativos de revenda · posição da fotografia', color:'mix', items:[
        [70,'Ativos de revenda','produtos'], [71,'Com estoque A','produtos']]},
    {key:'financeiro', title:'Financeiro', subtitle:'Valores nominais · aberto inclui vencidos', color:'finance', monetary:true, items:[
        [49,'Pagar em aberto','R$'], [50,'Pagar vencidas','R$'], [54,'Receber em aberto','R$'], [55,'Receber vencidas','R$']]}
];

function visibleChartSelection() {
    return state.captureMode ? state.captureCharts : state.overviewCharts;
}

function chartValue(r, monetary) {
    const v = r?.[monetary ? 'VALOR_RS' : 'QUANTIDADE'];
    return !r || r.DISPONIVEL === false || !has(v) || !Number.isFinite(Number(v)) || Number(v) < 0 ? null : Number(v);
}

function renderOperationalCharts() {
    const root = $('operational-grid');
    root.replaceChildren();
    for (const def of operationalCharts) {
        const panel = el('section', 'operational-chart chart-' + def.color);
        panel.dataset.chartGroup = def.key;
        append(panel, el('h3', '', def.title), el('p', 'operational-subtitle', def.subtitle + (def.snapshotOnly ? ' · ' + datefmt($('day').value) : '')));
        const rows = def.items.map(([id,label,unit]) => {
            const r = def.snapshotOnly ? allInd(id) : metricFor(id);
            return {id,label,unit,r,value:chartValue(r,def.monetary)};
        });
        const maximum = Math.max(1, ...rows.map(row=>row.value ?? 0));
        const plot = el('div', 'operational-plot');
        plot.style.setProperty('--bar-count', rows.length);
        for (const row of rows) {
            const {id,label,unit,r,value} = row;
            const text = value === null ? '—' : def.monetary ? money.format(value) : num(value);
            const b = button('', () => {
                if (r && value !== null) openDetail({kind:'indicador',id,title:labelOf(r), ...(def.snapshotOnly ? {} : periodDetail(r))});
            }, 'operational-column');
            b.disabled = value === null;
            b.dataset.indicator = String(id);
            b.setAttribute('aria-label', (r ? labelOf(r) : label) + ': ' + (value === null ? 'Não disponível' : text + (def.monetary ? '' : ' ' + unit)));
            b.title = b.getAttribute('aria-label') + (value === null ? '' : ' · Clique para detalhar');
            const track = el('span', 'operational-track');
            const bar = el('span', 'operational-bar');
            if (value === null) bar.classList.add('missing');
            else if (value === 0) bar.classList.add('zero');
            bar.style.height = (value === null ? 0 : value / maximum * 100) + '%';
            track.append(bar);
            append(b, el('strong','operational-value',text), track, el('span','operational-label',label), el('small','operational-unit',unit));
            plot.append(b);
        }
        panel.append(plot);
        if (def.key === 'fiscal') panel.append(el('small','operational-note','Critérios independentes; não somar.'));
        if (def.snapshotOnly) panel.append(el('small','operational-note','Demais situações na página Andamento de pedidos. Não é conversão entre etapas.'));
        if (rows.some(row=>row.value===null)) panel.append(el('small','operational-note','— = informação indisponível, não zero.'));
        root.append(panel);
    }
}

function updateOperationalVisibility() {
    const active = state.group === 'geral', printing = active && !!state.captureMode;
    const selected = visibleOverviewSelection(), charts = visibleChartSelection();
    let count = 0;
    for (const panel of $('operational-grid').children) {
        panel.hidden = !active || !selected.has(panel.dataset.chartGroup) || !charts.has(panel.dataset.chartGroup);
        if (!panel.hidden) count++;
    }
    $('operational-analysis').hidden = !active || count === 0;
    const collapsed = !printing && state.analysisCollapsed;
    $('operational-grid').hidden = collapsed;
    $('operational-toggle').setAttribute('aria-expanded', String(!collapsed));
    $('operational-toggle').querySelector('.collapse-indicator').textContent = collapsed ? '+' : '−';
    $('operational-toggle').disabled = printing;
    for (const input of $('chart-choices').querySelectorAll('input')) {
        input.checked = charts.has(input.value) && selected.has(input.value);
        input.disabled = !selected.has(input.value);
    }
    $('chart-settings-note').textContent = printing
        ? 'Gráficos opcionais na captura. Se houver pouco espaço, pode ser necessário rolar a página.'
        : 'Os gráficos acompanham os setores visíveis. Escolha os que deseja manter no painel.';
}

// Guardar apenas preferências de interface, sem valores, credenciais ou dados de negócio.
// Cada versão tem sua configuração própria; a captura não herda as escolhas do painel.
const visualPreferenceKey = 'monitor-demo.visual.v014.' + (embed ? 'intranet' : 'completo');
function saveVisualPreferences() {
    try {
        localStorage.setItem(visualPreferenceKey, JSON.stringify({
            overviewSelection:[...state.overviewSelection], captureSelection:[...state.captureSelection],
            overviewCharts:[...state.overviewCharts], captureCharts:[...state.captureCharts],
            collapsedSections:[...state.collapsedSections], analysisCollapsed:state.analysisCollapsed,
            overviewTrend:state.overviewTrend
        }));
    } catch (_) { /* Navegador sem armazenamento: manter escolhas nesta sessão. */ }
}
function restoreVisualPreferences() {
    try {
        const saved = JSON.parse(localStorage.getItem(visualPreferenceKey) || 'null');
        if (!saved) return;
        const groups = captureGroups.map(([key])=>key), charts = operationalCharts.map(c=>c.key);
        for (const key of ['overviewSelection','captureSelection','overviewCharts','captureCharts','collapsedSections']) {
            if (!Array.isArray(saved[key])) continue;
            const allowed = key.endsWith('Selection') ? groups : charts;
            const items = saved[key].filter(k=>allowed.includes(k));
            if (key.endsWith('Selection') && !items.length) continue;
            state[key] = new Set(items);
        }
        for (const key of ['overviewTrend','analysisCollapsed']) if (typeof saved[key] === 'boolean') state[key] = saved[key];
    } catch (_) { /* Configuração inválida ou bloqueada: manter padrões. */ }
}

// V0.13 | Preferências visuais independentes da visão geral e do modo print.
// As escolhas permanecem na sessão da página, inclusive nas atualizações ao vivo.
const captureGroups = [
    ['topo', 'Cartões principais'], ['fiscal', 'Cadastro e fiscal'],
    ['compras', 'Compras e recebimento'], ['comercial', 'Comercial e expedição'],
    ['financeiro', 'Financeiro'], ['mix', 'Status do mix']
];

function visibleOverviewSelection() {
    return state.captureMode ? state.captureSelection : state.overviewSelection;
}

function updateTrendVisibility() {
    $('trend').hidden = ['fontes', 'auditoria'].includes(state.group)
        || (state.group === 'geral' && (state.captureMode || !state.overviewTrend));
}

function applyCaptureSelection() {
    const main = document.querySelector('main');
    const active = state.group === 'geral';
    const printing = active && !!state.captureMode;
    const selected = visibleOverviewSelection();
    const grid = document.querySelector('.executive-sections');
    const custom = active && !printing && selected.size < captureGroups.length;
    $('overview').hidden = active && !selected.has('topo');
    main.classList.toggle('overview-customized', custom);
    main.classList.toggle('capture-top-only', printing && selected.size === 1 && selected.has('topo'));
    $('section-collapse-actions').hidden = printing;
    // Cada linha permanece completa: os blocos visíveis dividem 20 colunas.
    if (grid) {
        const rows = [[['fiscal',10],['compras',10]], [['comercial',7],['financeiro',9],['mix',4]]];
        let rowCount = 0;
        for (const row of rows) {
            const visible = row.filter(([key]) => selected.has(key));
            if (visible.length) rowCount++;
            const total = visible.reduce((sum, [, weight]) => sum + weight, 0);
            let remaining = 20;
            for (const [key, weight] of row) {
                const section = grid.querySelector('[data-capture-group="' + key + '"]');
                if (!section) continue;
                section.hidden = active && !selected.has(key);
                const collapsed = active && !printing && state.collapsedSections.has(key);
                section.classList.toggle('section-collapsed', collapsed);
                const tileRow = section.querySelector('.executive-tiles');
                tileRow.hidden = collapsed;
                const toggle = section.querySelector('.section-collapse');
                toggle.disabled = printing;
                toggle.setAttribute('aria-expanded', String(!collapsed));
                toggle.querySelector('.collapse-indicator').textContent = collapsed ? '+' : '−';
                section.style.removeProperty('--capture-span');
                if ((printing || custom) && selected.has(key)) {
                    const span = key === visible[visible.length - 1][0]
                        ? remaining : Math.round(20 * weight / total);
                    section.style.setProperty('--capture-span', span);
                    remaining -= span;
                }
            }
        }
        grid.hidden = active && rowCount === 0;
        grid.style.setProperty('--capture-rows', Math.max(1, rowCount));
    }
    for (const input of $('capture-choices').querySelectorAll('input')) {
        input.checked = selected.has(input.value);
        input.disabled = input.checked && selected.size === 1;
    }
    $('overview-trend-choice').hidden = printing;
    $('overview-trend-toggle').checked = state.overviewTrend;
    updateTrendVisibility();
    updateOperationalVisibility();
}

function setCaptureSettings(open) {
    $('capture-settings').hidden = !open;
    $('capture-options').setAttribute('aria-expanded', String(open));
}

function changeOverviewSelection(selection) {
    // Fechar detalhes evita deixar registros de um bloco ocultado na tela.
    closeDetail();
    if (state.captureMode) state.captureSelection = selection;
    else state.overviewSelection = selection;
    saveVisualPreferences();
    applyCaptureSelection();
    // Não mostrar uma série financeira remanescente depois de ocultar o setor.
    if (!state.captureMode && state.group === 'geral') {
        setupTrend();
        $('trend-chart').replaceChildren();
        $('trend-summary').replaceChildren();
        if (state.overviewTrend && state.history) drawTrend();
    }
}

function initCaptureSettings() {
    restoreVisualPreferences();
    for (const [key, name] of captureGroups) {
        const label = el('label', 'capture-choice');
        const input = el('input');
        input.type = 'checkbox';
        input.value = key;
        input.addEventListener('change', () => {
            const selection = new Set(visibleOverviewSelection());
            if (input.checked) selection.add(key);
            else if (selection.size > 1) selection.delete(key);
            changeOverviewSelection(selection);
        });
        append(label, input, el('span', '', name));
        $('capture-choices').append(label);
    }
    for (const chart of operationalCharts) {
        const label = el('label','capture-choice');
        const input = el('input');
        input.type = 'checkbox';
        input.value = chart.key;
        input.addEventListener('change', () => {
            const selection = visibleChartSelection();
            if (input.checked) selection.add(chart.key);
            else selection.delete(chart.key);
            closeDetail();
            saveVisualPreferences();
            updateOperationalVisibility();
        });
        append(label,input,el('span','',chart.title));
        $('chart-choices').append(label);
    }
    $('expand-sections').addEventListener('click', () => {
        state.collapsedSections.clear();
        state.analysisCollapsed = false;
        saveVisualPreferences(); applyCaptureSelection();
    });
    $('collapse-sections').addEventListener('click', () => {
        state.collapsedSections = new Set(operationalCharts.map(c=>c.key));
        saveVisualPreferences(); applyCaptureSelection();
    });
    $('operational-toggle').addEventListener('click', () => {
        if (state.captureMode) return;
        state.analysisCollapsed = !state.analysisCollapsed;
        saveVisualPreferences(); updateOperationalVisibility();
    });
    $('overview-trend-toggle').addEventListener('change', () => {
        if (state.captureMode || state.group !== 'geral') return;
        state.overviewTrend = $('overview-trend-toggle').checked;
        saveVisualPreferences();
        closeDetail();
        updateTrendVisibility();
        if (state.overviewTrend) {
            if (state.history) drawTrend();
            else loadTrend();
        }
    });
    $('capture-options').addEventListener('click', () => setCaptureSettings($('capture-settings').hidden));
    $('capture-done').addEventListener('click', () => {
        setCaptureSettings(false);
        $('capture-options').focus();
    });
    $('capture-operational').addEventListener('click', () => {
        changeOverviewSelection(new Set(captureGroups.map(([key]) => key).filter(key => key !== 'financeiro')));
    });
    $('capture-all').addEventListener('click', () => {
        changeOverviewSelection(new Set(captureGroups.map(([key]) => key)));
    });
    applyCaptureSelection();
}

// A captura preserva a referência e oculta filtros e gráficos históricos.
function updateCaptureMode() {
    const active = !!state.captureMode && state.group === 'geral';
    document.querySelector('main').classList.toggle('capture-view', active);
    $('capture-mode').textContent = active ? 'Sair do modo print' : 'Modo print';
    $('capture-mode').setAttribute('aria-pressed', String(active));
    $('capture-context').hidden = !active;
    $('capture-options').hidden = state.group !== 'geral';
    $('capture-options').textContent = active ? 'Configurar print' : 'Configurar painel';
    $('capture-settings-title').textContent = active ? 'Escolha os blocos da captura' : 'Escolha os blocos da visão geral';
    $('capture-settings').setAttribute('aria-label', active ? 'Configurar modo print' : 'Configurar visão geral');
    if (state.group !== 'geral') setCaptureSettings(false);
    applyCaptureSelection();
    if (active) {
        const start = state.periodStart || $('day').value;
        const end = state.periodEnd || $('day').value;
        const dateText = start === end ? datefmt(end) : datefmt(start) + ' a ' + datefmt(end);
        $('capture-context').textContent = 'Referência: ' + dateText + ' · ' + $('timestamp').textContent + ' · ' + $('freshness').textContent;
        $('capture-context').classList.toggle('stale', $('freshness').classList.contains('stale'));
        if (state.periodLoading) $('capture-context').textContent += ' · Intervalo em cálculo; valores exibidos ainda são da data de referência.';
        if (state.periodError) $('capture-context').textContent += ' · Intervalo indisponível; exibindo somente a data de referência.';
        if ($('notice').classList.contains('error')) $('capture-context').textContent += ' · ' + $('notice').textContent;
    }
}

function render() {
    nav();
    const isExecutive = state.group === 'geral';
    $('periodo-geral').hidden = !isExecutive || (!state.showPeriod && !state.periodError);
    $('period-toggle').hidden = !isExecutive;
    $('period-toggle').setAttribute('aria-expanded', String(!$('periodo-geral').hidden));
    $('period-toggle').textContent = state.periodError ? 'Período indisponível' : state.periodLoading ? 'Calculando período…' : state.periodStart ? 'Período: ' + datefmt(state.periodStart) + ' a ' + datefmt(state.periodEnd) : 'Período ▾';
    $('capture-mode').hidden = !isExecutive;
    if (!isExecutive) state.captureMode = false;
    updateCaptureMode();
    document.querySelector('main').classList.toggle('executive-view', isExecutive);
    const group = groups.find(g => g[0] === state.group);
    $('heading').textContent = group[1];
    $('subtitle').textContent = ({
        geral: 'Resumo executivo, tendências e pendências',
        fontes: 'Consulta detalhada às fontes da fotografia selecionada',
        andamento: 'Pedidos emitidos na data selecionada e etapas alcançadas',
        auditoria: 'Critérios técnicos, exceções e regras de negócio em validação'
    })[state.group] || 'Acompanhamento das movimentações e pendências';
    const root = $('overview'), secondary = $('secondary-overview');
    root.replaceChildren();
    secondary.replaceChildren();
    updateTrendVisibility();
    if (state.group === 'fontes') {
        const panel = el('div', 'panel source-picker'), lab = el('label', '', 'Fonte de dados'), sel = el('select');
        sel.id = 'source-choice';
        for (const k of Object.keys(names)) {
            if (!(k in state.sources))
                continue;
            const opt = el('option', '', names[k] + ' · ' + num(state.sources[k]) + ' registros');
            opt.value = k;
            sel.append(opt);
        }
        sel.value = state.exploreSource || 'pedidos_venda';
        lab.append(sel);
        panel.append(lab);
        const open = () => {
            state.exploreSource = sel.value;
            openDetail({ kind: 'fonte', fonte: sel.value, title: names[sel.value] }, false);
        };
        sel.addEventListener('change', open);
        panel.append(button('Consultar fonte', open));
        root.append(panel);
        if (state.lot && !state.detail)
            open();
        return;
    }
    if (state.group === 'geral') {
        renderExecutive(root, secondary);
        return;
    }
    if (group[3].length) {
        const h = el('div', 'section-head');
        append(h, el('h2', '', 'Indicadores principais'), el('small', '', 'Clique para investigar'));
        const grid = el('div', 'cards primary-cards' + (state.group === 'financeiro' ? ' finance-cards' : state.group === 'cadastro' ? ' cadastro-cards' : ''));
        for (const id of group[3]) {
            const r = allInd(id);
            if (r)
                grid.append(card(r));
        }
        root.append(h, grid);
    }
    if (state.group === 'andamento')
        root.append(flow());
    if (state.group === 'comercial')
        secondary.append(el('div', 'notice', 'Movimentações registradas na data de referência, inclusive de pedidos emitidos anteriormente. Andamento de pedidos acompanha somente os pedidos emitidos na data selecionada.'));
    if (state.group === 'cadastro')
        secondary.append(el('div', 'notice', 'Indicadores fiscais demonstrativos. Não confundir registros alterados com cobertura total.'));
    if (state.group === 'auditoria')
        root.append(el('div', 'notice', 'Indicadores e detalhamentos são gerados com registros fictícios; não representam critérios operacionais reais.'));
    secondary.append(compactGrid(sections[state.group] || []));
}

// ============================================================================
// 07 | Detalhamento, pesquisa, ordenação e exportação
// ============================================================================

function closeDetail() {
    state.detailGeneration++;
    state.detail = null;
    $('detail').hidden = true;
    $('row-info').hidden = true;
}

function openDetail(d, scroll = true) {
    if (state.captureMode) {
        state.captureMode = false;
        setCaptureSettings(false);
        updateCaptureMode();
        if (state.overviewTrend && state.history) drawTrend();
    }
    state.detail = d;
    state.offset = 0;
    state.q = '';
    state.searchField = '';
    state.sortField = '';
    state.sortDir = 'asc';
    $('field-filter').hidden = false;
    $('search').value = '';
    $('detail').hidden = false;
    $('row-info').hidden = true;
    $('detail-title').textContent = d.title;
    loadDetail();
    if (scroll)
        $('detail').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function requestDetail(d, off, lim, q) {
    let params = {
        lote: state.lot,
        offset: off,
        limite: lim,
        q,
        ...(state.searchField ? { campo: state.searchField } : {}),
        ...(state.sortField ? { ordenar: state.sortField, direcao: state.sortDir } : {})
    };
    if (d.kind === 'indicador')
        return api('/api/detalhe', {
            ...params,
            indicador: d.id,
            ...(d.diaEvento ? { dia_evento: d.diaEvento } : {}),
            ...(d.inicioEvento ? { inicio_evento: d.inicioEvento, fim_evento: d.fimEvento } : {})
        });
    if (d.kind === 'rel')
        return api('/api/relacionados', { ...params, fonte: d.fonte, chave: d.chave, valor: d.valor });
    return api('/api/explorar', { ...params, fonte: d.fonte });
}
const preferred = ['NUMERO_PEDIDO','NUMERO_NOTA','CODIGO_PRODUTO','DESCRICAO','FORNECEDOR','CLIENTE','UNIDADE','SITUACAO','VALOR_NOMINAL','QUANTIDADE','DATA_EMISSAO'];
const fieldLabels = {NUMERO_PEDIDO:'Número do pedido', NUMERO_NOTA:'Número da nota', CODIGO_PRODUTO:'Código do produto', NUMERO_CARGA:'Número da carga', NUMERO_BONUS:'Número do bônus', VALOR_NOMINAL:'Valor nominal', DATA_EMISSAO:'Emissão', DATA_VENCIMENTO:'Vencimento', ID_REGISTRO:'ID do registro'};
function fieldTitle(c) { return fieldLabels[c] || title(c); }
const detailDates = new Set([
    'ULTIMA_ALTERACAO','ULTIMA_ENTRADA','ULTIMA_CONFERENCIA','FIM_DIGITACAO',
    'EMISSAO_MAPA','INICIO_SEPARACAO','FIM_SEPARACAO','INICIO_CHECKOUT','FIM_CHECKOUT',
    'FIM_CONFERENCIA','PREVISAO_ENTREGA','AUTORIZACAO_SEFAZ','SAIDA_VEICULO',
    'DATACOMPLETA','DATAINSERT','DATA_HORA_MOVIMENTACAO',
    'ALTERACAO_PRECO_TABELA','ALTERACAO_PRECO_VENDA','ATUALIZACAO_PRECO_VENDA'
]);
const detailTimestamps = new Set([
    'ULTIMA_ALTERACAO','ULTIMA_CONFERENCIA','FIM_DIGITACAO','EMISSAO_MAPA',
    'INICIO_SEPARACAO','FIM_SEPARACAO','INICIO_CHECKOUT','FIM_CHECKOUT','FIM_CONFERENCIA',
    'AUTORIZACAO_SEFAZ','SAIDA_VEICULO','DATACOMPLETA','DATA_HORA_MOVIMENTACAO',
    'ALTERACAO_PRECO_TABELA','ALTERACAO_PRECO_VENDA','ATUALIZACAO_PRECO_VENDA'
]);
const detailQuantities = new Set([
    'QTUNITCX','TOTPESO','TOTVOLUME','NUMNOTAS','TOTAL_ITENS','TOTAL_SKUS','ITENS_CONFERIDOS',
    'TOTAL_PEDIDOS','PEDIDOS_FATURADOS','REGISTROS_FORNECEDOR','REGISTROS_ESTOQUE_F1',
    'ESTOQUE_FISICO','ESTOQUE_GERENCIAL','RESERVA','DIAS_AGUARDANDO_FECHAMENTO'
]);
const detailPrices = new Set(['PRECO_TABELA','PRECO_VENDA','PRECO_COMPRA','PRECO_LIQUIDO']);
const detailHourParts = /^(HORA|MINUTO)(?:_LANCAMENTO|LIBERA|FAT|MON|FECHA)?$/;
function detailFieldKind(c) {
    if (/^VALOR(?:_|$)/.test(c) || c === 'VALORTOTAL' || c === 'VLTOTAL' || detailPrices.has(c)) return 'currency';
    if (/^QUANTIDADE(?:_|$)/.test(c) || c === 'DIFERENCA_QUANTIDADE' || detailQuantities.has(c)) return 'quantity';
    if (/^(DATA_|DT|HORARIO_)/.test(c) || detailDates.has(c) || c === 'HORA_ULTIMO_REGISTRO') return 'date';
    if (detailHourParts.test(c)) return 'hour';
    return 'text';
}
// Formata a representação decimal sem converter códigos nem arredondar casas significativas.
function detailDecimal(s,minDecimals=0) {
    const m=s.match(/^([+-]?)(\d+)(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/);
    if (!m) return null;
    const exp=Number(m[4]||0);
    if (!Number.isInteger(exp) || Math.abs(exp)>100) return null;
    const frac=m[3]||'', digits=m[2]+frac, split=m[2].length+exp;
    let whole=split<=0?'0':digits.slice(0,split).padEnd(split,'0');
    let tail=split<=0?'0'.repeat(-split)+digits:digits.slice(split);
    whole=whole.replace(/^0+(?=\d)/,'');
    tail=tail.replace(/0+$/,'').padEnd(minDecimals,'0');
    const sign=m[1]==='-' && /[1-9]/.test(digits)?'-':'';
    return sign+whole.replace(/\B(?=(\d{3})+(?!\d))/g,'.')+(tail?','+tail:'');
}
function detailDate(c,s) {
    const d=s.match(/^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}:\d{2}:\d{2})(\.\d+)?(Z|[+-]\d{2}:?\d{2})?)?$/);
    if (!d) return s; // Formatos já brasileiros, horários avulsos e textos não são reinterpretados.
    const y=+d[1], m=+d[2], day=+d[3];
    const leap=y%4===0&&(y%100!==0||y%400===0);
    if(m<1||m>12||day<1||day>[31,leap?29:28,31,30,31,30,31,31,30,31,30,31][m-1]) return s;
    const time=d[4], sub=d[5]&&/[1-9]/.test(d[5])?d[5].replace('.',','):'', zone=d[6]||'';
    if(time){const [h,min,sec]=time.split(':').map(Number);if(h>23||min>59||sec>59)return s;}
    const showTime=time&&(time!=='00:00:00'||sub||zone||detailTimestamps.has(c)||/^HORARIO_/.test(c));
    return `${d[3]}/${d[2]}/${d[1]}`+(showTime?' '+time+sub+(zone?' '+zone:''):'');
}
function displayField(c,v) {
    if (!has(v)) return '—';
    const s=String(v), kind=detailFieldKind(c);
    if(kind==='currency'||kind==='quantity') {
        const value=detailDecimal(s,kind==='currency'?2:0);
        if(value!==null) return kind==='currency'?(value.startsWith('-')?'-R$ '+value.slice(1):'R$ '+value):value;
    }
    if(kind==='date') return detailDate(c,s);
    if(kind==='hour' && /^\d{1,2}$/.test(s) && Number(s)<=(c.startsWith('MINUTO')?59:23)) return s.padStart(2,'0');
    return s;
}

async function loadDetail() {
    const d = state.detail;
    if (!d)
        return;
    const token = ++state.detailGeneration;
    $('detail-meta').textContent = 'Consultando registros...';
    $('detail-warning').replaceChildren();
    $('records').replaceChildren();
    $('row-info').hidden = true;
    $('export').disabled = true;
    $('prev').disabled = true;
    $('next').disabled = true;
    try {
        const r = await requestDetail(d, state.offset, state.limit, state.q);
        if (token !== state.detailGeneration)
            return;
        state.result = r;
        $('detail-kicker').textContent = d.kind === 'indicador' ? 'INDICADOR ' + d.id + (allInd(+d.id) ? ' · ' + rotinaText(allInd(+d.id)) : '') : 'FONTE DE DADOS';
        $('detail-meta').textContent = (names[r.fonte] || r.fonte) + ' • ' + num(r.total) + ' linhas de origem' + (d.kind === 'indicador' ? ' • ' + num(r.quantidade_detalhe) + ' na unidade do indicador' : '') + ' • ' + (r.inicio_evento ? datefmt(r.inicio_evento) + ' a ' + datefmt(r.fim_evento) : datefmt(r.dia_evento || r.lote.dia_referencia));
        if (d.kind === 'indicador') {
            const meta = metricFor(+d.id);
            if (meta) {
                const info = el('div', 'detail-indicator-info');
                const items = [['Indicador', labelOf(meta)], ['Unidade', meta.UNIDADE], ['Tipo de análise', meta.TIPO_ANALISE], ['Escopo', meta.ESCOPO], ['Rotina', rotinaText(meta)], ['Valor total nominal', [49,50,54,55].includes(+d.id) && has(r.valor_detalhe) ? money.format(Number(r.valor_detalhe)) : null]];
                for (const [label, value] of items) if (has(value)) {
                    const field = el('div');
                    append(field, el('small', '', label), el('strong', '', String(value)));
                    info.append(field);
                }
                $('detail-warning').append(info);
            }
            const msg = r.complementar ? (r.disponivel ? r.nota : 'Não disponível: ' + r.nota) : r.reconstruido ? 'Reconstruído a partir dos registros disponíveis na fotografia; não é um total histórico auditado.' : r.ok ? 'Conferência com resumo: OK' + (r.chave ? ' · contagem distinta por ' + r.chave + '; a tabela pode apresentar várias linhas para a mesma chave.' : '') : 'Divergência entre resumo e detalhe — não utilizar para cobrança.';
            $('detail-warning').append(el('div', 'notice' + (r.ok || r.reconstruido || r.complementar ? '' : ' error'), msg + (r.reconstruido && r.nota ? ' ' + r.nota : '') + (r.reconstruido && r.chave ? ' Contagem distinta por ' + r.chave + '; a tabela conserva as linhas de origem.' : '')));
        }
        const priority = [65,66].includes(+d.id) ? ['NCM','UF_FORNECEDOR','TIPO_FORNECEDOR','MOTIVO_PENDENCIA','CODIGO_PRODUTO','DESCRICAO','FORNECEDOR'] : [49,50,54,55].includes(+d.id) ? ['FORNECEDOR','CLIENTE','CODIGO_CLIENTE','ID_LANCAMENTO','IDTITULO','DUPLICATA','PARCELA','SITUACAO','DATA_VENCIMENTO','VALOR_NOMINAL','FILIAL'] : [];
        const order = [...new Set([...priority,...preferred])];
        let cols = [...order.filter(c => r.colunas.includes(c)), ...r.colunas.filter(c => !order.includes(c))];
        const field = $('search-field');
        field.replaceChildren(el('option', '', 'Todas as colunas'));
        field.firstChild.value = '';
        for (const c of cols) {
            const o = el('option', '', fieldTitle(c));
            o.value = c;
            field.append(o);
        }
        field.value = state.searchField || '';
        const head = el('tr');
        head.append(el('th', '', 'Registro'));
        cols.forEach(c => {
            const th = el('th');
            const b = button(fieldTitle(c) + (state.sortField === c ? (state.sortDir === 'asc' ? ' ↑' : ' ↓') : ' ↕'), () => {
                state.sortDir = state.sortField === c && state.sortDir === 'asc' ? 'desc' : 'asc';
                state.sortField = c;
                state.offset = 0;
                loadDetail();
            }, 'sort-button');
            if (state.sortField === c)
                th.setAttribute('aria-sort', state.sortDir === 'asc' ? 'ascending' : 'descending');
            th.append(b);
            head.append(th);
        });
        const thead = el('thead');
        thead.append(head);
        const body = el('tbody');
        for (const x of r.registros) {
            let tr = el('tr'), td = el('td');
            td.append(button('Abrir', () => rowInfo(r.fonte, x), 'rowbtn'));
            tr.append(td);
            cols.forEach(c => {
                let v = displayField(c,x[c]);
                let t = el('td', ['currency','quantity'].includes(detailFieldKind(c)) ? 'detail-numeric' : '', v);
                t.title = has(x[c]) && String(x[c]) !== v ? 'Origem: ' + String(x[c]) : v;
                tr.append(t);
            });
            body.append(tr);
        }
        if (!r.registros.length) {
            let tr = el('tr'), t = el('td', '', 'Nenhum registro encontrado para esta seleção.');
            t.colSpan = cols.length + 1;
            tr.append(t);
            body.append(tr);
        }
        $('records').replaceChildren(thead, body);
        $('pages').textContent = r.filtrados ? `${nf.format(r.offset + 1)}–${nf.format(Math.min(r.offset + r.limite, r.filtrados))} de ${nf.format(r.filtrados)} linhas` : '0 linhas';
        $('prev').disabled = r.offset === 0;
        $('next').disabled = r.offset + r.limite >= r.filtrados;
        $('export').disabled = !r.filtrados;
    }
    catch (e) {
        if (token === state.detailGeneration) {
            $('detail-warning').append(el('div', 'notice error', e.message));
            if (e.snapshotExpired) $('detail-warning').append(button('Recarregar fotografia', () => refresh()));
        }
    }
}

function rowInfo(f, x) {
    const p = $('row-info');
    p.hidden = false;
    p.replaceChildren(el('h2', '', 'Informações do registro'));
    const grid = el('div', 'fields');
    Object.entries(x).forEach(([k, v]) => {
        const box = el('div', 'field');
        const value = el('span', '', displayField(k,v));
        if (has(v) && String(v) !== value.textContent) value.title = 'Origem: ' + String(v);
        append(box, el('small', '', fieldTitle(k)), value);
        grid.append(box);
    });
    p.append(grid);
    const links = [];
    function link(target, key) {
        if (has(x[key]) && target !== f)
            links.push(button(names[target], () => openDetail({ kind: 'rel', fonte: target, chave: key, valor: x[key], title: names[target] + ' • ' + x[key] })));
    }
    if (f.startsWith('pedidos_compra')) {
        link('pedidos_compra', 'NUMERO_PEDIDO');
        link('pedidos_compra_itens', 'NUMERO_PEDIDO');
    }
    if (f.startsWith('pedidos_venda') || f === 'faturamento') {
        link('pedidos_venda', 'NUMERO_PEDIDO');
        link('pedidos_venda_itens', 'NUMERO_PEDIDO');
        link('faturamento', 'NUMERO_PEDIDO');
    }
    if (['pedidos_venda', 'faturamento', 'cargas'].includes(f) && Number(x.NUMERO_CARGA) > 0) {
        link('cargas', 'NUMERO_CARGA');
        link('pedidos_venda', 'NUMERO_CARGA');
        link('faturamento', 'NUMERO_CARGA');
    }
    if (['bonus', 'bonus_itens', 'notas_entrada'].includes(f)) {
        link('bonus', 'NUMERO_BONUS');
        link('bonus_itens', 'NUMERO_BONUS');
        link('notas_entrada', 'NUMERO_BONUS');
    }
    if (has(x.CODIGO_PRODUTO)) {
        link('produtos', 'CODIGO_PRODUTO');
        link('precificacao', 'CODIGO_PRODUTO');
        link('tributacao_saida', 'CODIGO_PRODUTO');
    }
    if (links.length) {
        p.append(el('h2', '', 'Registros relacionados'));
        const row = el('div', 'related');
        row.append(...links);
        p.append(row);
    }
    p.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function csvCell(v) {
    let s = String(v ?? '');
    if (/^[\s]*[=+@-]/.test(s) && !/^[-+]?\d+(\.\d+)?$/.test(s))
        s = "'" + s;
    return '"' + s.replaceAll('"', '""') + '"';
}

async function exportCSV() {
    const d = state.detail, lot = state.lot, q = state.q, field = state.searchField, sort = state.sortField, dir = state.sortDir;
    if (!d)
        return;
    $('export').disabled = true;
    try {
        let lines = [], off = 0, total;
        do {
            if (state.lot !== lot || state.detail !== d || state.q !== q || state.searchField !== field || state.sortField !== sort || state.sortDir !== dir)
                throw new Error('Seleção alterada.');
            const r = await requestDetail(d, off, 500, q);
            if (off === 0) {
                total = r.filtrados;
                lines.push(r.colunas.map(csvCell).join(';'));
            }
            for (const row of r.registros)
                lines.push(r.colunas.map(c => csvCell(row[c])).join(';'));
            off += r.registros.length;
            if (!r.registros.length)
                break;
        } while (off < total);
        const url = URL.createObjectURL(new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' }));
        const a = el('a');
        a.href = url;
        a.download = 'MonitorDemo_' + (d.id || d.fonte) + '_' + lot + '.csv';
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
    catch (e) {
        $('detail-warning').append(el('div', 'notice error', e.message));
        if (e.snapshotExpired) $('detail-warning').append(button('Recarregar fotografia', () => refresh()));
    }
    finally {
        $('export').disabled = false;
    }
}

// ============================================================================
// 08 | Eventos dos controles da página
// ============================================================================
$('period-toggle').addEventListener('click', () => {
    state.showPeriod = !state.showPeriod;
    $('periodo-geral').hidden = !state.showPeriod;
    $('period-toggle').setAttribute('aria-expanded', String(state.showPeriod));
});
$('capture-mode').addEventListener('click', () => {
    state.captureMode = !state.captureMode;
    closeDetail();
    setCaptureSettings(false);
    updateCaptureMode();
    if (!state.captureMode && state.overviewTrend && state.history) drawTrend();
    window.scrollTo(0, 0);
});
$('aplicar-periodo').addEventListener('click', () => {
    const start = $('periodo-inicio').value;
    const end = $('periodo-fim').value;
    const reference = $('day').value;
    if (!start || !end || start > end || end > reference || start < '1900-01-01') {
        $('periodo-nota').textContent = 'Escolha início e fim válidos, até a data da fotografia.';
        return;
    }
    if ((Date.parse(end) - Date.parse(start)) / 86400000 > 366) {
        $('periodo-nota').textContent = 'O intervalo pode ter no máximo 366 dias de diferença.';
        return;
    }
    closeDetail();
    state.periodStart = start;
    state.periodEnd = end;
    carregarPeriodo();
});
function resetPeriodo() {
    state.periodStart = null;
    state.periodEnd = null;
    $('periodo-inicio').value = $('day').value;
    $('periodo-fim').value = $('day').value;
}
$('limpar-periodo').addEventListener('click', () => {
    closeDetail();
    resetPeriodo();
    carregarPeriodo();
});
$('day').addEventListener('change', () => {
    $('live').checked = false;
    resetPeriodo();
    fillLots();
    load();
});
$('lot').addEventListener('change', () => {
    $('live').checked = false;
    load();
});
$('live').addEventListener('change', () => {
    if ($('live').checked)
        refresh();
});
$('refresh').addEventListener('click', () => refresh());
$('close-detail').addEventListener('click', () => {
    const id = state.detail?.id;
    closeDetail();
    if (state.group === 'geral' && id) {
        const tile = document.querySelector('.executive-card[data-indicator="' + Number(id) + '"]');
        if (tile) { tile.focus({preventScroll:true}); tile.scrollIntoView({behavior:'smooth',block:'center'}); }
    }
});
$('prev').addEventListener('click', () => {
    state.offset = Math.max(0, state.offset - state.limit);
    loadDetail();
});
$('next').addEventListener('click', () => {
    state.offset += state.limit;
    loadDetail();
});
let timer;
$('search').title = 'A pesquisa utiliza o valor de origem (ex.: 2026-12-14 ou 3.49). O CSV mantém esse formato.';
$('search').addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
        state.q = $('search').value.trim().slice(0, 200);
        state.offset = 0;
        loadDetail();
    }, 250);
});
$('export').addEventListener('click', exportCSV);
$('search-field').addEventListener('change', () => {
    state.searchField = $('search-field').value;
    state.offset = 0;
    loadDetail();
});
// V0.16.1 | Mini sidebar: controle interno e navegação sempre disponível.
function initSidebar() {
    const toggle = $('sidebar-toggle');
    if (embed || !toggle) return;
    const key = 'monitor-demo.sidebar.completo';
    let collapsed = false;
    try { collapsed = localStorage.getItem(key) === 'recolhido'; } catch (_) {}
    const apply = () => {
        document.body.classList.toggle('sidebar-collapsed', collapsed);
        toggle.setAttribute('aria-expanded', String(!collapsed));
        toggle.querySelector('.sidebar-toggle-icon').textContent = collapsed ? '»' : '«';
        const label = collapsed ? 'Expandir menu lateral' : 'Recolher menu lateral';
        toggle.setAttribute('aria-label', label);
        toggle.title = label;
    };
    apply();
    toggle.addEventListener('click', () => {
        collapsed = !collapsed;
        apply();
        try { localStorage.setItem(key, collapsed ? 'recolhido' : 'aberto'); } catch (_) {}
        requestAnimationFrame(() => { if (state.history) drawTrend(); });
    });
}

initSidebar();
initCaptureSettings();
nav();
refresh(true);
setInterval(() => refresh(false, true), 30000);

// ============================================================================
// 09 | Histórico e gráficos comparativos
// ============================================================================
// Historico: observacoes diarias, sem imputar zero e sem usar fotografias futuras.
let trendToken = 0;

function isoOffset(d, n) {
    let t = new Date(d + 'T12:00:00Z');
    t.setUTCDate(t.getUTCDate() + n);
    return t.toISOString().slice(0, 10);
}

function trendAllowed(r) {
    const id = +r.ORDEM;
    return state.group !== 'geral' || state.overviewSelection.has('financeiro') || !((id >= 47 && id <= 61) || [63,64].includes(id));
}

function setupTrend() {
    const select = $('trend-ind'), before = select.value;
    const ids = state.group === 'geral' ? [...new Set([...execSections.flatMap(x => x[1]), 49, 50, 54, 55, ...(!embed ? state.inds.map(r => +r.ORDEM) : [])])] : [...(groups.find(g => g[0] === state.group)?.[3] || []), ...(sections[state.group] || []).flatMap(x => x[1])];
    const choices = state.inds.filter(r => ids.includes(+r.ORDEM) && trendAllowed(r));
    select.replaceChildren(...choices.map(r => {
        const o = el('option', '', r.ORDEM + ' · ' + labelOf(r));
        o.value = r.ORDEM;
        return o;
    }));
    if (choices.some(r => String(r.ORDEM) === before))
        select.value = before;
    else if (choices.length)
        select.value = String(choices[0].ORDEM);
    updateTrendVisibility();
    setupSecond();
    const end = $('day').value;
    $('trend-start').max = end;
    $('trend-end').max = end;
    if (!$('trend-end').value || $('trend-end').value > end)
        $('trend-end').value = end;
    if (!$('trend-start').value || $('trend-start').value > end)
        $('trend-start').value = isoOffset(end, -6);
}

function point(d, id, field) {
    const r = d?.indicadores?.[String(id)];
    if (!r || !has(r[field]))
        return null;
    const x = Number(r[field]);
    return Number.isFinite(x) ? x : null;
}

function setupSecond() {
    const r = allInd(+$('trend-ind').value), sel = $('trend-second'), prev = sel.value;
    sel.replaceChildren(el('option', '', 'Sem segunda série'));
    sel.firstChild.value = '';
    if (r)
        for (const t of state.inds) {
            if (!trendAllowed(t) || (embed && ![...execSections.flatMap(x => x[1]), 49, 50, 54, 55].includes(+t.ORDEM)) || t.ORDEM === r.ORDEM || t.UNIDADE !== r.UNIDADE || t.TIPO_ANALISE !== r.TIPO_ANALISE)
                continue;
            const o = el('option', '', labelOf(t));
            o.value = t.ORDEM;
            sel.append(o);
        }
    if ([...sel.options].some(x => x.value === prev))
        sel.value = prev;
}

function changeText(a, b, fmt) {
    if (a === null || b === null)
        return 'Sem base comparável';
    const dif = b - a;
    return (dif > 0 ? '+' : '') + fmt(dif) + (a === 0 ? ' · % indisponível (base zero)' : ' · ' + (dif > 0 ? '+' : '') + nf.format(Math.round(dif / Math.abs(a) * 10000) / 100) + '%');
}

function hojeSP() {
    return new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
}

function deltaFor(r) {
    if ($('day').value === hojeSP())
        return 'Dia em andamento · comparação parcial no gráfico';
    const ds = state.history?.dias;
    if (!ds || ds.length < 2 || ds.at(-1).dia !== $('day').value)
        return '';
    const a = point(ds[0], r.ORDEM, 'QUANTIDADE'), b = point(ds.at(-1), r.ORDEM, 'QUANTIDADE');
    if (a === null || b === null)
        return '';
    const origin = ds[0].indicadores[String(r.ORDEM)]?.origem;
    return 'Dia vs. ' + datefmt(ds[0].dia) + (origin !== 'observado' ? ' (retrospectivo)' : '') + ': ' + changeText(a, b, nf.format);
}

async function loadTrend() {
    if (!state.lot || ['fontes', 'auditoria'].includes(state.group))
        return;
    const token = ++trendToken, lot = state.lot, period = $('trend-period').value, end = period === 'custom' ? $('trend-end').value : $('day').value;
    const start = period === 'custom' ? $('trend-start').value : isoOffset(end, period === '1' ? -1 : 1 - Number(period));
    // 1 dia: gráfico com ontem e hoje, mas comparação de dois dias individuais.
    // 7/30 dias: janelas inclusivas de exatamente 7/30 dias.
    const comparisonStart = period === '1' ? end : start;
    $('custom-wrap').hidden = period !== 'custom';
    $('custom-end-wrap').hidden = period !== 'custom';
    if (!start || !end || start > end || end > $('day').value) {
        state.history = null;
        $('trend-chart').replaceChildren();
        $('trend-summary').replaceChildren();
        $('trend-note').textContent = 'Selecione um intervalo válido, até a data da fotografia.';
        render();
        return;
    }
    try {
        const h = await api('/api/historico', { lote: lot, inicio: start, fim: end, inicio_comparacao: comparisonStart, modo: $('trend-mode').value });
        if (token !== trendToken || lot !== state.lot)
            return;
        state.history = h;
        drawTrend();
        if (state.group !== 'fontes')
            render();
    }
    catch (e) {
        if (token === trendToken) {
            state.history = null;
            $('trend-summary').replaceChildren();
            $('trend-chart').replaceChildren();
            $('trend-note').textContent = 'Histórico indisponível: ' + e.message;
            if (state.group !== 'fontes')
                render();
        }
    }
}

function svgEl(tag, attrs = {}, txt) {
    const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k, v] of Object.entries(attrs))
        e.setAttribute(k, String(v));
    if (txt !== undefined)
        e.textContent = txt;
    return e;
}

// Movimentações: totais distintos calculados no servidor sobre a mesma fotografia.
// Posições: comparar início e fim, sem somar saldos, estoques ou pendências.
function trendNumber(value) {
    if (!has(value)) return null;
    const n = Number(value);
    return Number.isFinite(n) ? n : null;
}

function appendTrendStat(root, label, value, description = '') {
    const b = el('div', 'trend-stat');
    append(b, el('small', '', label), el('strong', '', value));
    if (description) b.append(el('small', 'trend-stat-description', description));
    root.append(b);
}

function rangeLabel(p) {
    return p.inicio === p.fim ? datefmt(p.inicio) : datefmt(p.inicio) + ' a ' + datefmt(p.fim);
}

function drawTrendSummary(sum, ds, id, field, fmt) {
    const cmp = state.history?.comparativos?.[id];
    const movement = String(allInd(+id)?.TIPO_ANALISE || '').startsWith('MOVIMENTACAO DO PERIODO');
    const partial = ds.at(-1).dia === hojeSP();
    if (movement && cmp) {
        const a = cmp.atual, b = cmp.anterior;
        const av = trendNumber(a[field]), bv = trendNumber(b[field]);
        const stats = a.estatisticas[field], priorStats = b.estatisticas[field];
        const mean = trendNumber(stats.media), peak = trendNumber(stats.pico);
        const coverage = p => `${p.dias_cobertos}/${p.dias} dias com cobertura indicativa`;
        const complete = a.dias_cobertos === a.dias && b.dias_cobertos === b.dias &&
            stats.dias_com_valor === a.dias && priorStats.dias_com_valor === b.dias;
        appendTrendStat(sum, 'Total localizado' + (partial ? ' · parcial' : ''), av === null ? 'Sem dado' : fmt(av), rangeLabel(a) + ' · ' + coverage(a));
        appendTrendStat(sum, 'Período anterior', bv === null ? 'Sem dado' : fmt(bv), rangeLabel(b) + ' · ' + coverage(b));
        appendTrendStat(sum, 'Média diária localizada', mean === null ? 'Sem dado' : fmt(mean), stats.dias_com_valor + ' dias com valor');
        appendTrendStat(sum, 'Maior movimentação diária', peak === null ? 'Sem dado' : fmt(peak), stats.data_pico ? datefmt(stats.data_pico) : 'Sem data');
        appendTrendStat(sum, 'Variação vs. período anterior' + (partial ? ' · parcial' : ''), complete ? changeText(bv, av, fmt) : 'Sem cobertura comparável', 'Janelas de ' + a.dias + ' dia(s) · mesma duração');
        return 'Resumo: registros da fotografia selecionada. Totais distintos podem diferir da soma diária; média e pico usam valores diários. O gráfico preserva observações anteriores e pode divergir do resumo se registros mudaram. ';
    }
    if (movement) {
        appendTrendStat(sum, 'Comparação de movimentações', 'Sem regra de período disponível');
        return 'Não há regra de totalização por intervalo disponível para este indicador. ';
    }
    const first = point(ds[0], id, field), last = point(ds.at(-1), id, field);
    appendTrendStat(sum, 'Posição inicial · ' + datefmt(ds[0].dia), first === null ? 'Sem dado' : fmt(first));
    appendTrendStat(sum, 'Posição final · ' + datefmt(ds.at(-1).dia), last === null ? 'Sem dado' : fmt(last));
    appendTrendStat(sum, 'Variação entre posições' + (partial ? ' · parcial' : ''), changeText(first, last, fmt), 'Posições não são somadas');
    return 'Indicador de posição, situação ou vínculo: comparação entre fotografias inicial e final, sem somar os dias. ';
}

function drawTrend() {
    const ds = state.history?.dias;
    if (!ds || !ds.length || $('trend').hidden)
        return;
    const id = $('trend-ind').value, second = $('trend-second').value, field = $('trend-metric').value, fmt = field === 'VALOR_RS' ? money.format : nf.format;
    const ids = [id, ...(second ? [second] : [])], series = ids.map(k => ({ id: k, vals: ds.map(d => point(d, k, field)), color: k === id ? '#79b8f5' : '#4abb9c' }));
    const vals = series[0].vals;
    const sum = $('trend-summary');
    sum.replaceChildren();
    const summaryNote = drawTrendSummary(sum, ds, id, field, fmt);
    const valid = series.flatMap(s => s.vals.filter(v => v !== null)), root = $('trend-chart');
    root.replaceChildren();
    if (valid.length) {
        const w = Math.max(420, Math.round(root.clientWidth || 880)), h = 290, left = field === 'VALOR_RS' ? 115 : 65, right = 30, top = 22, bottom = 45;
        let lo = Math.min(0, ...valid), hi = Math.max(0, ...valid), tickCount = 4;
        if (field === 'QUANTIDADE') {
            const step = Math.max(1, Math.ceil((hi - lo) / 4));
            lo = Math.floor(lo / step) * step;
            hi = Math.max(lo + step, Math.ceil(hi / step) * step);
            tickCount = Math.round((hi - lo) / step);
        } else if (hi === lo) hi = lo + 1;
        const range = hi - lo;
        const X = i => left + (w - left - right) * (ds.length === 1 ? 0.5 : i / (ds.length - 1)), Y = v => top + (h - top - bottom) * (1 - (v - lo) / range);
        const svg = svgEl('svg', {
            viewBox: `0 0 ${w} ${h}`,
            class: 'trend-svg',
            role: 'img',
            'aria-label': 'Evolução diária; lacunas não são zero'
        });
        for (let j = 0; j <= tickCount; j++) {
            const v = field === 'QUANTIDADE' ? Math.round(lo + range * j / tickCount) : lo + range * j / tickCount, y = Y(v);
            svg.append(svgEl('line', { x1: left, y1: y, x2: w - right, y2: y, stroke: '#34475d', 'stroke-dasharray': '3 4' }), svgEl('text', { x: left - 9, y: y + 4, 'text-anchor': 'end' }, fmt(v)));
        }
        const step = Math.max(1, Math.ceil(ds.length / 7));
        for (let i = 0; i < ds.length; i++)
            if (i % step === 0 || i === ds.length - 1)
                svg.append(svgEl('text', { x: X(i), y: h - 17, 'text-anchor': 'middle' }, datefmt(ds[i].dia).slice(0, 5)));
        for (const s of series)
            for (let i = 0; i < ds.length; i++) {
                const v = s.vals[i];
                if (v === null)
                    continue;
                const d = ds[i], origin = d.indicadores[s.id].origem, retro = origin !== 'observado';
                if (i > 0 && s.vals[i - 1] !== null)
                    svg.append(svgEl('line', {
                        x1: X(i - 1),
                        y1: Y(s.vals[i - 1]),
                        x2: X(i),
                        y2: Y(v),
                        stroke: s.color,
                        'stroke-width': 2.5,
                        'stroke-dasharray': retro || ds[i - 1].indicadores[s.id]?.origem !== 'observado' ? '5 4' : 'none'
                    }));
                const circle = svgEl('circle', {
                    cx: X(i),
                    cy: Y(v),
                    r: 4.8,
                    fill: retro ? '#101722' : s.color,
                    stroke: s.color,
                    'stroke-width': 2,
                    tabindex: 0,
                    role: 'button',
                    'aria-label': datefmt(d.dia) + ' ' + fmt(v) + ' ' + origin
                });
                circle.append(svgEl('title', {}, labelOf(allInd(+s.id)) + ' · ' + datefmt(d.dia) + ' · ' + fmt(v) + ' · ' + origin));
                const select = () => {
                    if (origin === 'reconstruido' || origin === 'sem_registro_localizado') {
                        openDetail({ kind: 'indicador', id: s.id, diaEvento: d.dia, title: labelOf(allInd(+s.id)) + ' · ' + datefmt(d.dia) });
                        return;
                    }
                    $('live').checked = false;
                    $('day').value = d.dia;
                    fillLots(d.lote.lote);
                    load().then(() => openDetail({ kind: 'indicador', id: s.id, title: labelOf(allInd(+s.id)) }));
                };
                circle.addEventListener('click', select);
                circle.addEventListener('keydown', e => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        select();
                    }
                });
                svg.append(circle);
                // Rótulos diretos só quando há espaço suficiente e uma única série.
                if (series.length === 1 && ds.length <= 14 && (w-left-right)/Math.max(1,ds.length-1) >= 65)
                    svg.append(svgEl('text', {x:X(i), y:Y(v)-10, 'text-anchor':'middle', 'pointer-events':'none'}, fmt(v)));
            }
        root.append(svg);
        const legend = el('div', 'chart-legend');
        for (const s of series) {
            const item = el('span');
            const dot = el('i');
            dot.style.background = s.color;
            append(item, dot, el('span', '', labelOf(allInd(+s.id))));
            legend.append(item);
        }
        root.append(legend);
    }
    else
        root.append(el('p', '', 'Não há observações comparáveis neste período e medida.'));
    const count = vals.filter(v => v !== null).length, reconstructed = ds.filter(d => d.indicadores[id]?.origem === 'reconstruido').length;
    $('trend-note').textContent = summaryNote + count + ' de ' + ds.length + ' datas com informação; ' + reconstructed + ' reconstruídas. Pontos vazados/tracejados: retrospectivos ou reconstruídos. Zero localizado não comprova ausência histórica. Lacunas sem cobertura ficam vazias. Posições antigas exigem fotografia; hoje pode estar incompleto. Clique nos pontos. ' + (state.history.cobertura?.[id]?.primeiro ? 'Primeiro/último evento localizado: ' + datefmt(state.history.cobertura[id].primeiro) + ' a ' + datefmt(state.history.cobertura[id].ultimo) + '.' : 'Sem intervalo de eventos disponível para este indicador.');
}
$('trend-ind').addEventListener('change', () => {
    setupSecond();
    drawTrend();
});
for (const k of ['trend-second', 'trend-metric'])
    $(k).addEventListener('change', drawTrend);
for (const k of ['trend-period', 'trend-start', 'trend-end', 'trend-mode'])
    $(k).addEventListener('change', loadTrend);
