# Controle de Tempo da Rotina

Aplicativo web (**PWA**) leve e 100% local para acompanhar blocos da rotina diária, contabilizar horas trabalhadas e registrar interrupções ao longo do dia — sem necessidade de backend ou criação de conta.

## Por que criei este projeto?

Desenvolvi este site (que pode ser instalado como aplicativo no celular) inicialmente para uso próprio: por trabalhar em casa, eu estava perdendo o controle da minha carga horária e chegando a passar de 10h por dia. Como me ajudou bastante a organizar a rotina, decidi compartilhá-lo.

## Funcionalidades

- **Cronômetro inteligente pela rotina**: lê o relógio do dispositivo e identifica automaticamente o bloco planejado para o horário atual (*Trabalho*, *Pessoal* ou *Pausa*), adaptando o botão de início e a cor conforme a categoria.
- **Registro de interrupções**: ao pausar um bloco, permite informar o motivo (com chips rápidos ou texto livre) e salva automaticamente na linha do tempo do dia.
- **Meta diária de trabalho**: acompanha o progresso diário (padrão **8h 00m**, configurável em formato **24H**), exibindo percentual concluído, tempo restante, total trabalhado, maior foco e total de interrupções.
- **Rotina planejada personalizável**: crie, edite, remova ou restaure os blocos planejados do dia com horários no formato **24H**.
- **Histórico e edição manual**: navegue entre dias anteriores, adicione ou edite trechos e pausas manualmente.
- **Backup local em JSON**: todos os dados ficam salvos no `localStorage` do navegador, com suporte a exportar e importar backups em `.json`.
- **Tema claro e escuro**: alternância rápida entre modo claro e modo escuro.
- **Alertas de início de bloco (opcional)**: chave na aba Rotina que faz o celular vibrar, notificar e manter a tela acesa quando cada bloco começa.
- **Português (padrão) e inglês**: botão `EN`/`PT` no cabeçalho; ao selecionar o inglês, o link do manual aponta para o [manual em inglês](./docs/MANUAL.en.md).
- **Instalável como aplicativo (PWA)**: compatível com Android (Chrome/Edge) e iOS/iPadOS (Safari → *Compartilhar* → *Adicionar à Tela de Início*).

## Como usar

1. Acesse a versão publicada via HTTPS ou abra o arquivo `index.html` diretamente no navegador.
2. Na aba **Rotina**, ajuste sua meta diária e os blocos planejados, se desejar.
3. Na aba **Hoje**, clique no botão principal para iniciar o bloco correspondente ao horário atual.

Para instruções detalhadas de todas as telas e recursos, consulte o [Manual de Operação](./docs/MANUAL.md) ([English manual](./docs/MANUAL.en.md)).

## Contribuições

Contribuições, sugestões de melhorias e relatos de problemas são bem-vindos!

Repositório oficial: [https://github.com/Voigres/ControleRotina](https://github.com/Voigres/ControleRotina)

1. Faça um fork do projeto.
2. Crie uma branch para sua melhoria (`git checkout -b feature/minha-melhoria`).
3. Faça o commit das alterações e abra um **Pull Request**.

## Autoria

Desenvolvido por **Sérgio Vieira**.

## Licença

Este projeto está licenciado sob a **Licença MIT** — consulte o arquivo [LICENSE](./LICENSE) para mais detalhes.
