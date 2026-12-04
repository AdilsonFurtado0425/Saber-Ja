# Prompt para o Google Stitch: Saber Já

Este prompt será usado no Google Stitch para gerar os ecrãs do webapp **Saber Já**, uma plataforma de criação e realização de simulados com correção automática. Os ecrãs servem como referência visual para a implementação da aplicação.

---

Desenha os ecrãs de um webapp responsivo chamado **Saber Já**. A plataforma destina-se a estudantes, candidatos, professores, formadores, instituições de ensino, empresas e equipas de Recursos Humanos. Deve permitir criar simulados, responder a perguntas, consultar resultados e partilhar um simulado.

**Estilo visual.** Interface clara adequado a pessoas com baixa vizão e cegas, atual e acolhedora, adequada a contextos de estudo e formação. Usa fundo cinza muito claro (#F5F7FB), cartões brancos, azul como cor principal (#365CF5), texto azul-escuro (#17233B) e verde para respostas corretas. Usa vermelho apenas para erros e avisos. Cantos arredondados discretos, ícones simples e tipografia sem serifa muito legível. Mantém boa hierarquia visual, espaço entre elementos e áreas clicáveis com pelo menos 44 px. Evita ecrãs sobrecarregados ou com excesso de decoração.

**Estrutura comum.** No cabeçalho, apresenta a marca «Saber Já» e um menu simples com «Início», «Simulados», «Resultados» e «Criar simulado». Inclui um acesso visível a «Acessibilidade» em todos os ecrãs principais. Em telemóveis, adapta o menu sem esconder as ações essenciais.

**Ecrã 1 · Início.** Saudação e mensagem breve de incentivo. Mostra cartões com o número de simulados disponíveis, simulados realizados e média de aproveitamento. Apresenta alguns simulados recentes com título, número de perguntas, duração e botão «Começar». Inclui um atalho «Criar simulado».

**Ecrã 2 · Simulados.** Lista ou grelha de simulados. Cada cartão apresenta título, descrição, quantidade de perguntas, duração e ações «Começar», «Editar» e «Partilhar». Inclui pesquisa, filtro por tema ou estado e um estado vazio com convite para criar o primeiro simulado.

**Ecrã 3 · Criar ou editar simulado.** Campos para título, descrição e duração. Permite adicionar perguntas de escolha múltipla ou verdadeiro/falso, inserir opções, selecionar a resposta correta e acrescentar uma explicação. Apresenta ações claras «Adicionar pergunta», «Guardar simulado» e «Cancelar», além de indicação do número de perguntas.

**Ecrã 4 · Realizar simulado.** Mostra o título, progresso («Pergunta 2 de 10»), barra de progresso, enunciado e opções de resposta em controlos grandes. Inclui navegação «Pergunta anterior» e «Próxima pergunta», temporizador quando aplicável e botão «Terminar simulado». Apresenta uma confirmação antes da submissão.

**Ecrã 5 · Resultado e revisão.** Apresenta a classificação de forma destacada, respostas certas em relação ao total e uma mensagem de feedback. Lista cada pergunta com a resposta dada, resposta correta e explicação. Inclui «Tentar novamente», «Voltar aos simulados» e «Imprimir resultado».

**Ecrã 6 · Contatos.** Apresenta a classificação de forma destacada, respostas certas em relação ao total e uma mensagem de feedback. Lista cada pergunta com a resposta dada, resposta correta e explicação. Inclui «Tentar novamente», «Voltar aos simulados» e «Imprimir resultado».

**Ecrã 7 · Partilhar simulado.** Apresenta o título do simulado e as seguintes formas de partilha, claramente identificadas:
- **QR code:** código QR com instrução para o digitalizar.
- **URL:** endereço completo do simulado num campo selecionável e só de leitura, com botão «Copiar URL».
- **Link:** botão «Copiar link» para copiar a ligação partilhável.
- **Abrir diretamente:** botão «Abrir simulado» que leva à página pública do simulado.

Depois de copiar, mostra uma confirmação acessível, como «Link copiado». Não inventes um endereço real; usa um exemplo visual, como `https://saberja.pt/s/abc123`.

**Ecrã 8 · Acessibilidade.** Cria um painel ou janela de definições que possa ser aberta em qualquer ecrã. Inclui opções fáceis de ativar:
- «Texto maior», com pelo menos três níveis de tamanho.
- «Alto contraste».
- «Reduzir animações».
- «Otimizar para leitor de ecrã».
- «Atalhos de teclado» e uma indicação de como navegar sem rato.

Mostra claramente o estado de cada opção e permite repor as definições. A interface deve continuar utilizável com leitor de ecrã: títulos e campos com nomes claros, ordem de leitura lógica, foco de teclado visível e botões com rótulos descritivos. Não uses apenas cor para comunicar acertos, erros ou seleção. Inclui texto ou ícones acompanhados por rótulos. Para pessoas cegas, prevê descrições acessíveis do conteúdo visual, incluindo uma alternativa textual ao QR code com o link correspondente.

**Estados a representar.** Inclui exemplos de: lista sem simulados, simulado sem perguntas, resposta ainda não selecionada, tempo quase esgotado, submissão concluída, erro de ligação e link copiado. Mensagens de erro devem explicar o problema e indicar o próximo passo.

**Regras de conteúdo.** Usa português europeu consistente: «simulado», «pergunta», «resposta», «duração», «resultados» e «Acessibilidade». Mantém os textos curtos, humanos e claros. Não mostres dados pessoais reais nem prometas uma classificação ou aprovação.
