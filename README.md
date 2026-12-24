# Meu Dia Planner (PWA)

## Publicar gratuitamente
1. Crie uma conta no GitHub e um repositório público chamado `meu-dia-planner`.
2. Envie todos os arquivos desta pasta para a raiz do repositório.
3. No GitHub, abra Settings > Pages.
4. Em Build and deployment, escolha Deploy from a branch; selecione `main` e `/ (root)`; salve.
5. Aguarde a publicação. O endereço será parecido com `https://SEU-USUARIO.github.io/meu-dia-planner/`.
6. No iPhone, abra esse endereço no Safari, toque em Compartilhar e escolha Adicionar à Tela de Início.

## Dados e notificações
As tarefas ficam salvas no armazenamento local do navegador daquele dispositivo. Exporte/backup não está incluído nesta versão.
A permissão de notificação pode ser solicitada ao marcar lembretes. Esta versão simples não implementa push no servidor: notificações locais dependem de a página permanecer aberta; para alertas confiáveis com o app fechado, é preciso integrar um serviço de push e backend.

## Arquivos
- `index.html`: interface
- `app.js`: agenda, checklist e armazenamento local
- `manifest.webmanifest`: configuração PWA
- `sw.js`: cache offline
- `icon-192.png` e `icon-512.png`: ícones
