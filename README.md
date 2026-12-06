# Inov@Rede Saúde 360

Plataforma piloto do projeto **Inov@Rede Saúde 360: Mentoria integrada para governança humanizada, qualidade de gestão e excelência assistencial no SUS**.

## Finalidade

Disponibilizar uma visão nacional de indicadores públicos de saúde, com seleção por estado, município e indicador, apoiando a mentoria e a tomada de decisão de gestores municipais e equipes da Estratégia Saúde da Família.

## Funcionalidades do piloto

- dashboard consolidado;
- filtros territoriais nacionais;
- indicadores demográficos, de estabelecimentos e de produção assistencial;
- indicadores automáticos de pré-natal, baixo peso ao nascer, maternidade na adolescência, Apgar no quinto minuto, anomalias congênitas e causas de óbito mal definidas;
- metas automatizáveis quando a fonte fornece numerador, denominador e periodicidade compatíveis;
- rotinas de atualização registradas em `automation/`;
- dados e históricos estáticos servidos pelo GitHub Pages.

## Fontes e limites

O piloto utiliza fontes públicas oficiais, incluindo IBGE e sistemas do DATASUS. Disponibilidade, competência, granularidade, revisão e defasagem variam entre sistemas. O painel deve exibir indisponibilidade quando a fonte não retorna um valor, sem substituir dados ausentes por estimativas não identificadas.

## Maturidade tecnológica

Situação conservadora em 13/09/2026: **TRL 1 comprovado; TRL 2 em consolidação documental**. Consulte o [dossiê de evidências](docs/trl-evidencias.md).

## Créditos

Projeto coordenado pelo docente **Vitor Luis Tenório Mati**, Universidade Federal de Lavras — UFLA.

## Publicação

Site gratuito hospedado no GitHub Pages: <https://jrodriguesteixeira-tech.github.io/inovarede-saude-360/>


## Aplicativo PWA
A branch `feature/pwa-app` introduz a primeira camada de Progressive Web App: manifesto, ícone, convite de instalação e Service Worker para o shell estático. A navegação principal pode abrir offline depois do primeiro carregamento; indicadores JSON e endpoints de autenticação/API não são armazenados em cache.

O modelo de acesso escolhido é **isolado por município**. A autenticação e as políticas de isolamento no Supabase serão implementadas em etapa própria, com RLS por município antes de disponibilizar qualquer dado privado. Consulte [docs/pwa-architecture.md](docs/pwa-architecture.md).
