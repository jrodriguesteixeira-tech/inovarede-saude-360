# Inov@Rede Saúde 360 — primeira etapa PWA

## Objetivo
Preparar o site existente para instalação como aplicativo (PWA), mantendo o GitHub Pages e a versão atual. Esta etapa não substitui o site nem ativa autenticação.

## Arquivos
- `manifest.webmanifest`: identidade, escopo e modo de exibição do aplicativo.
- `service-worker.js`: cache do shell estático e fallback de navegação offline.
- `pwa.js`: registro do Service Worker e convite de instalação.
- `icons/app-icon.svg`: ícone vetorial.
- `index.html` e `area-aluno.html`: vinculados ao manifesto e ao script PWA.

## Comportamento offline e proteção dos dados
O shell e os recursos estáticos podem ser reutilizados offline. Arquivos JSON, rotas de autenticação e endpoints REST são deliberadamente excluídos do cache. Portanto, o PWA não promete consulta offline dos indicadores e não armazena respostas potencialmente desatualizadas ou dados de usuários no cache compartilhado.

## Modelo de acesso isolado por município — próxima etapa
A separação entre municípios deve ser imposta no backend, não apenas por filtros da interface. Antes de ativar login e dados privados, implementar:
1. tabela de municípios/tenants;
2. associação usuário–município com papéis (gestor municipal, equipe, mentor e administrador técnico);
3. `tenant_id` obrigatório em todos os registros privados;
4. políticas RLS que validem a associação do usuário autenticado ao município solicitado;
5. papéis administrativos definidos somente por fluxo confiável, nunca por atualização livre do perfil pelo próprio usuário;
6. testes automatizados que tentem ler, inserir, atualizar e excluir dados de outro município.

O esquema Supabase atual é apenas um esboço da área do aluno e não deve ser considerado pronto para produção: a política atual de perfil permite atualização pelo próprio usuário e precisa ser redesenhada antes de qualquer uso com papéis privilegiados.

## Validação
- Publicar primeiro em branch de funcionalidade e revisar via pull request.
- Testar HTTPS, instalação em Android/desktop e experiência de navegação offline.
- Testar atualização do Service Worker após mudança de versão do cache.
- Validar layout em telas pequenas e leitores de tela.
- Confirmar que indicadores e dados privados não são servidos pelo cache offline.

## Limitações desta entrega
A implementação adiciona a camada PWA inicial. Não implementa ainda autenticação, gestão de usuários, isolamento de tenants no banco, sincronização offline de formulários ou notificações push.
