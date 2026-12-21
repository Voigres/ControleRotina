# Manual de Operação — Controle de Tempo da Rotina

🇧🇷 **Português** | 🇺🇸 [English](./MANUAL.en.md)

Este manual explica como usar todas as funcionalidades do **Controle de Tempo da Rotina** no dia a dia.

---

## 1. Instalação como Aplicativo (PWA)

O aplicativo pode ser usado diretamente no navegador ou instalado na tela inicial do celular como um app nativo:

- **Android (Chrome / Edge):** abra o link do aplicativo e toque no aviso **Instalar aplicativo** (ou no menu `⋮` → **Adicionar à tela inicial**).
- **iPhone / iPad (Safari):** abra o link no **Safari**, toque no botão **Compartilhar** e selecione **Adicionar à Tela de Início**.

> **Privacidade:** todos os seus dados ficam salvos apenas localmente no navegador (`localStorage`), sem envio para servidores externos.

---

## 2. Cabeçalho e Tema

No topo da tela você encontra:
- **Relógio atual (24H):** usado para identificar automaticamente qual bloco da sua rotina está previsto para o momento.
- **Botão de Idioma (`EN` / `PT`):** alterna toda a interface entre **português (padrão)** e **inglês**. A escolha fica salva, e o link **Manual** do rodapé aponta para o manual no idioma selecionado. Seus dados não são alterados pelo idioma.
- **Botão de Tema (Lua / Sol):** alterna instantaneamente entre o **modo claro** e o **modo escuro**.
- **Abas de navegação:** **Hoje**, **Rotina** e **Histórico**.

---

## 3. Aba "Hoje" (Uso Diário)

### Navegação entre datas
- Use as setas `<` e `>` para consultar dias anteriores ou posteriores.
- Quando estiver vendo outra data, clique em **Voltar para Hoje** para retornar ao dia atual.

### Cartão do Cronômetro
1. **Bloco detectado automaticamente:** no topo do card aparece o bloco previsto para o horário atual (ex.: *Trabalho — Bloco 1 (06:30 – 09:00)*).
2. **Trocar de bloco antes de iniciar:** caso queira antecipar ou atrasar um bloco, use os links **`← Bloco anterior`** e **`Próximo bloco →`** abaixo do botão principal. Esses links desaparecem automaticamente assim que o cronômetro é iniciado.
3. **Iniciar:** clique no botão principal (**Iniciar \<Nome do Bloco\>**). A cor do botão e do status varia conforme a categoria:
   - **Trabalho** (índigo/verde): conta para a **Meta Diária de Trabalho**.
   - **Pessoal** (azul): cronometrado e registrado na linha do tempo, sem somar na meta de trabalho.
   - **Pausa** (âmbar): cronometrado e registrado na linha do tempo, sem somar na meta de trabalho.
4. **Pausar (Interrupção):** durante um bloco em andamento, clique em **Pausar (Interrupção)**.
   - O trecho executado até o momento é salvo automaticamente.
   - Você pode informar o motivo da interrupção digitando no campo ou tocando nos chips rápidos (*Teams / WhatsApp*, *Reunião*, *Assunto pessoal*, *Café / Água*, *Imprevisto*).
   - Clique em **Retomar Trabalho** para voltar ao foco ou em **Encerrar** para finalizar a pausa sem retomar.
5. **Encerrar:** finaliza o bloco atual, salva o trecho na linha do tempo do dia e volta a sincronizar o próximo bloco com o relógio.

### Resumo do Dia
Exibe em tempo real:
- **Progresso da Meta:** percentual concluído e quanto falta (ou quanto passou) da sua meta diária de trabalho.
- **Total Trabalhado:** soma de todos os blocos da categoria *Trabalho* no dia.
- **Maior Foco:** duração do maior bloco contínuo de trabalho.
- **Interrupções:** quantidade de pausas registradas e tempo total pausado.

### Trechos & Interrupções (Linha do Tempo)
- Lista em ordem cronológica todos os blocos e interrupções do dia.
- **Adicionar manualmente:** clique em **+ Adicionar trecho** para registrar um trecho ou interrupção que você esqueceu de cronometrar (horários no formato **24H**, ex.: `08:30`).
- **Editar ou excluir:** use os ícones de lápis (editar) ou lixeira (excluir) em cada item.

---

## 4. Aba "Rotina" (Planejamento)

### Meta Diária de Trabalho
- Informe sua meta diária no formato **24H** (padrão: `08:00`).
- Abaixo do título, o app mostra a **soma planejada** de todos os blocos da categoria *Trabalho* cadastrados na rotina.

### Blocos Planejados
- **Editar bloco:** altere diretamente o horário de início, horário de fim (formato `HH:MM`), a categoria (*Trabalho*, *Pessoal* ou *Pausa*) ou o nome do bloco. As alterações são salvas automaticamente.
- **+ Novo bloco:** adiciona um novo bloco à lista.
- **Remover bloco (`×`):** exclui o bloco selecionado.
- **Restaurar padrão:** redefine a meta para **8h** e recarrega os blocos padrão da rotina.

### Alertas de início de bloco
Na parte superior de **Blocos Planejados** há uma **chave** para ativar os alertas (e um botão **`?`** que abre uma explicação):
- **Ativada:** no minuto exato em que cada bloco planejado começa, o celular **vibra** e exibe uma **notificação** com o nome do bloco, e a **tela fica acesa** enquanto o app estiver aberto.
- Ao ativar pela primeira vez, o navegador pede **permissão para notificações** — toque em *Permitir*. Use **Testar agora** (dentro do `?`) para conferir.
- **Limitações:** não há servidor, então os avisos só funcionam com o app aberto (de preferência instalado na tela inicial). Modo *Não Perturbe* ou vibração desativada silenciam o aviso; iPhone/iPad não vibram pelo navegador; manter a tela acesa aumenta o consumo de bateria.

---

## 5. Aba "Histórico" e Backup

### Dias Registrados
- Mostra o resumo de todos os dias com registros (total trabalhado, meta atingida e interrupções).
- Clique em qualquer dia da lista para abri-lo na aba **Hoje** e visualizar ou editar seus trechos.

### Backup Local (JSON)
Como os dados ficam salvos no navegador, é recomendável fazer backups periódicos (ou usar o backup para transferir seus dados entre celular e computador):
- **Exportar Backup (JSON):** baixa um arquivo `.json` com sua meta, rotina e todo o histórico de dias.
- **Importar Backup (JSON):** restaura os dados a partir de um arquivo `.json` exportado anteriormente.
