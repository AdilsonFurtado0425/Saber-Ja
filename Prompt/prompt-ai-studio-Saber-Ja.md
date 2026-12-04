# Prompt para o Google AI Studio (Gemini)

O prompt será usado  no Google AI Studio para gerar a primeira versão funcional do **Saber Já**. Com ficheiro de critérios de aceitação para este projeto. Este prompt define o produto e os comportamentos essenciais.

---

Crie uma webapp responsiva, num único ficheiro HTML com CSS e JavaScript integrados, sem frameworks, chamada **Saber Já**. É uma plataforma para criar, organizar, realizar e partilhar simulados de preparação com correção automática. Destina-se a estudantes, candidatos, professores, formadores, instituições de ensino, empresas e equipas de Recursos Humanos.

Entregue o conteúdo completo de `index.html`, pronto a guardar e abrir num navegador moderno. Não inclua instruções incompletas, conteúdo fictício apresentado como real, nem comentários «TODO». Implemente os ecrãs, navegação e requisitos abaixo. Se alguma função depender de serviço externo ou configuração não incluída, indique essa limitação com clareza e mantenha um estado de demonstração funcional.

## Idioma e interface

- Toda a interface, mensagens de validação e feedback devem ter opção de tradução online.
- Use «simulado», «pergunta», «resposta», «duração», «resultados», «partilhar» e «Acessibilidade» de forma consistente.
- Crie uma interface clara, responsiva e acolhedora, adequada a estudo, formação e avaliação profissional.
- Use como referência visual: fundo creme `#F6F4EE`, azul-marinho `#0F2A44` para navegação e ações principais, tipografia serifada nos títulos e sem serifa no corpo, cantos arredondados de aproximadamente 8 px e áreas de toque com pelo menos 48 px.
- Garanta contraste de texto de pelo menos 4,5:1. Não comunique estados apenas pela cor.

## Ecrãs e navegação

Implemente uma navegação coerente entre os ecrãs seguintes. Em ecrãs largos, use um menu visível; em telemóveis, adapte-o sem esconder as ações principais. Inclua a marca «Saber Já» e um acesso persistente às opções de acessibilidade.

### Ecrã 1 · Entrar ou criar conta

- Campos de e-mail e palavra-passe.
- Botões «Entrar» e «Criar conta» e opção para mostrar ou ocultar a palavra-passe.
- Validar campos vazios e formato do e-mail, com mensagens claras.
- Se não houver um serviço de autenticação ligado, apresente a autenticação como demonstração local e deixe essa limitação explícita. Não afirme que o armazenamento local oferece autenticação segura para produção.

### Ecrã 2 · Início

- Saudação e resumo com simulados disponíveis, simulados realizados e média de aproveitamento.
- Secção de simulados recentes com título, número de perguntas, duração e botão «Começar».
- Atalhos «Ver simulados» e «Criar simulado».
- Inclua um estado inicial útil para quem ainda não criou simulados.

### Ecrã 3 · Simulados

- Apresente os simulados em lista ou cartões, com título, descrição, tema, número de perguntas, duração e estado.
- Permita pesquisar por título e filtrar por tema ou estado, se existirem dados para o filtro.
- Inclua as ações «Começar», «Editar», «Partilhar» e «Apagar», com confirmação antes de apagar.
- Inclua um estado vazio com a ação «Criar simulado».

### Ecrã 4 · Criar ou editar simulado

- Campos para título, descrição, tema e duração em minutos. Permita definir duração zero como «Sem limite».
- Permita adicionar, editar, remover e reordenar perguntas.
- Suporte perguntas de escolha múltipla e verdadeiro/falso.
- Em escolha múltipla, permita inserir opções e selecionar a resposta correta.
- Permita acrescentar uma explicação opcional, apresentada na revisão após a submissão.
- Valide título, enunciado, opções e resposta correta antes de guardar.
- Inclua «Adicionar pergunta», «Guardar simulado» e «Cancelar».
- Apresente de forma inequívoca qual opção está definida como correta.

### Ecrã 5 · Realizar simulado

- Mostre o título, o progresso (por exemplo, «Pergunta 2 de 10»), uma barra de progresso e o enunciado.
- Apresente as opções em controlos grandes, acessíveis por teclado e leitor de ecrã.
- Inclua navegação entre perguntas e indicação das perguntas respondidas e por responder.
- Mostre um temporizador quando houver duração definida. Quando o tempo terminar, submeta as respostas e informe a pessoa.
- Antes de terminar manualmente, confirme a submissão e indique se existem perguntas sem resposta.

### Ecrã 6 · Resultado e revisão

- Corrija automaticamente as perguntas suportadas assim que o simulado for submetido.
- Mostre a pontuação, a percentagem e o total de respostas certas.
- Apresente a revisão pergunta a pergunta, indicando a resposta dada, a resposta correta e a explicação, quando existir.
- Inclua as ações «Tentar novamente», «Voltar aos simulados» e «Imprimir resultado».
- Use texto e ícones, além de cor, para distinguir respostas corretas e incorretas.

### Ecrã 7 · Partilhar simulado

Crie um ecrã ou painel de partilha para um simulado, com estas opções visíveis e claramente identificadas:

- **QR code:** apresente um código QR que represente o endereço partilhável. Inclua também o endereço em texto alternativo para quem não consegue ver ou digitalizar o código.
- **URL:** mostre o endereço completo num campo selecionável e só de leitura, acompanhado pelo botão «Copiar URL».
- **Link:** inclua a ação «Copiar link» e uma confirmação acessível, como «Link copiado».
- **Abrir diretamente:** botão «Abrir simulado» que navega para o simulado partilhado.

Não invente um domínio real. Se a webapp estiver a ser aberta localmente ou não tiver publicação configurada, explique que a partilha pública requer alojamento e apresente um endereço de demonstração claramente identificado. O QR code deve codificar o mesmo endereço mostrado no campo URL.

### Ecrã 8 · Acessibilidade

Inclua um painel «Acessibilidade», disponível a partir do menu, com opções que possam ser ligadas e desligadas:

- **Texto maior:** pelo menos três níveis de tamanho, com pré-visualização.
- **Alto contraste:** reforço de contraste em texto, controlos, limites e foco.
- **Otimizar para leitor de ecrã:** nomes acessíveis, regiões identificadas, ordem de leitura lógica e mensagens de estado anunciadas.
- **Reduzir animações.**
- **Navegação por teclado:** foco sempre visível e atalhos documentados sem retirar o funcionamento normal das teclas.
- Botão «Repor definições».

Todos os controlos devem ter rótulos associados, imagens informativas devem ter texto alternativo, ícones decorativos devem ser ignorados pelo leitor de ecrã e os estados não podem depender apenas de cor. Garanta utilização sem rato. Não esconda conteúdo essencial quando o modo de alto contraste ou o texto ampliado estiver ativo.

## Importação e exportação

- Permita importar perguntas a partir de CSV com cabeçalhos documentados e uma mensagem de erro compreensível para ficheiros inválidos.
- Se incluir suporte a `.xlsx`, use uma biblioteca identificada e explique a dependência. Não simule uma importação que não tenha sido executada.
- Permita imprimir o resultado através da função de impressão do navegador e prepare o layout para impressão em papel ou para «Guardar como PDF».

## Dados e persistência

- Guarde simulados e preferências de acessibilidade em `localStorage`, para que continuem disponíveis no mesmo navegador após recarregar a página.
- Explique que os dados locais não são sincronizados entre dispositivos nem partilhados automaticamente com outras pessoas.
- Estruture os dados de forma clara, por exemplo: `users` (apenas para demonstração local, se existir autenticação), `quizzes`, `questions`, `attempts` e `preferences`.
- Não guarde dados pessoais desnecessários. Não inclua credenciais, chaves secretas ou uma promessa de segurança que a aplicação local não possa cumprir.

## Estados e mensagens

Inclua estados visuais e mensagens para: lista sem simulados; simulado sem perguntas; campo obrigatório em falta; resposta ainda não selecionada; perguntas por responder antes da submissão; tempo quase esgotado; tempo esgotado; resultado concluído; CSV inválido; ligação de partilha ainda indisponível; link copiado; erro inesperado. Cada mensagem deve explicar o que aconteceu e indicar o próximo passo.

## Qualidade da implementação

- Use HTML semântico e JavaScript simples, com funções separadas por responsabilidade.
- Evite dependências externas sempre que possível. Se uma dependência for necessária para gerar QR code ou ler Excel, indique-a e mantenha a aplicação utilizável quando o serviço externo estiver indisponível.
- Proteja a interface contra a apresentação de texto introduzido pelo utilizador como HTML executável.
- Não use botões sem ação nem links sem destino.
- Inclua no fim uma lista curta de funcionalidades implementadas e limitações, distinguindo claramente o que funciona localmente do que exige alojamento, servidor ou serviço externo.
