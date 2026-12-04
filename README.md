# Saber Já

Plataforma web acessível para criar, organizar, realizar e partilhar simulados de preparação com correção automática, recolha de resultados e sincronização opcional na nuvem.

## Funcionalidades Principais

- **Gestão de Simulados (`Simulados`)**: listagem com filtros por tema e estado, pré-visualização, edição, eliminação e estatística dos simulados mais partilhados.
- **Criação e Importação (`Criar simulado`)**: suporte para perguntas de escolha múltipla e verdadeiro/falso, definição de duração, limite de submissões, exportação em CSV e importação a partir de ficheiros `.csv` ou `.xlsx`.
- **Realização de Simulados**: temporizador, mapa de perguntas, campo opcional **Nome** para identificação do participante, correção automática e revisão pergunta a pergunta.
- **Recolha de Resultados (`Resultados`)**: armazenamento e consulta de submissões locais e de links partilhados na nuvem, com pesquisa, filtros, remoção e exportação em CSV.
- **Partilha Entre Dispositivos (`Partilhar`)**: geração de ligação direta, ligação portátil codificada no URL e código QR.
- **Sincronização na Nuvem (`Conta`)**: autenticação com Google e armazenamento persistente em Firebase Firestore (além de modo local offline em `localStorage`).
- **Acessibilidade (`Acessibilidade`)**: ampliação de texto até 150%, modo de alto contraste, redução de animações, atalhos de teclado e suporte para leitores de ecrã (ARIA), com interface disponível em PT, EN e ES.
- **Contacto (`Contacto`)**: formulário de apoio com histórico local, descarga de cópia em `.txt` e ligações sociais.

## Requisitos

- **Node.js** 18 ou superior
- **npm**

## Instalação e Execução

1. Instalar as dependências:

```bash
npm install
```

2. Iniciar o servidor de desenvolvimento (porta `3000`):

```bash
npm run dev
```

A aplicação ficará disponível em `http://localhost:3000`.

## Scripts Disponíveis

- `npm run dev` — inicia o servidor de desenvolvimento Vite na porta `3000` (`0.0.0.0`).
- `npm run build` — gera a compilação de produção na pasta `dist`.
- `npm run preview` — pré-visualiza localmente a compilação de produção.
- `npm run lint` — executa a verificação de tipos TypeScript (`tsc --noEmit`).
- `npm run clean` — remove os ficheiros gerados em `dist`.

## Estrutura do Projeto

- `index.html` — interface principal, estilos responsivos e lógica da aplicação.
- `src/main.tsx` e `src/firebaseClient.ts` — inicialização e integração com Firebase Authentication e Cloud Firestore.
- `firebase-applet-config.json` — configuração do projeto Firebase.
- `firebase-blueprint.json` e `firestore.rules` — esquema de dados e regras de segurança do Firestore.
- `public/assets/` — recursos gráficos e logótipos da aplicação.

## Notas de Segurança

Antes de publicar a aplicação para utilização pública alargada, recomenda-se rever e validar periodicamente as regras definidas em `firestore.rules` na consola do Firebase.
