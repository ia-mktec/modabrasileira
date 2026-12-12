# Visão anual por cliente no Relatório de Clientes (Susu + L&M)

## O que foi encontrado
- A cliente **Susu** existe e tem ordens de corte de 28/03/2024 até 12/05/2026 (229.935 peças em 2026).
- A **L&M** tem ordens a partir de 22/05/2026 (301.733 peças em 2026).
- A Susu some da lista porque o filtro padrão é "Últimos 6 meses": a lista só mostra clientes com ordens no período escolhido, e a última ordem da Susu é de maio.

## O que muda na tela
1. Novo período **"Este ano"** (01/01 até hoje) e seleção de **ano específico** (2024, 2025, 2026), além dos atuais.
2. O período padrão passa a ser **"Este ano"**.
3. A lista de clientes do filtro mostra **todos os clientes cadastrados**, mesmo sem ordens no período (aparecem com zero).
4. Ao marcar Susu e L&M juntas, os cartões de Ordens e Peças já mostram a **soma das duas**; os gráficos mostram cada uma separada.
5. Nova tabela **"Resumo por cliente"** com ordens e peças de cada cliente selecionado e a linha de **total**.

## Detalhes técnicos
- `RelatorioClientesPage.tsx`: `cutoff` vira intervalo `{inicio, fim}`; opções `ano_atual` e `ano_YYYY` geradas dos anos presentes em `ordens_corte.data_corte`.
- `allClienteNames` passa a partir de `clientes` (+ "Sem cadastro"/"Sem cliente" quando houver).
- Textos novos nos arquivos de tradução pt/en/zh.

## Ideia opcional
- Cadastrar um "grupo" ligando Susu e L&M para aparecerem sempre somadas como um só cliente.
