---
name: "Saber Já"
description: "Sistema de design acessível, claro e acolhedor para a plataforma de simulados educativos e de formação Saber Já."
---

## Overview

O **Saber Já** é uma plataforma web responsiva de criação e realização de simulados destinada a estudantes, candidatos, professores, formadores, instituições de ensino, empresas e equipas de Recursos Humanos. A interface prioriza a legibilidade, a calma cognitiva e a acessibilidade universal (incluindo utilizadores com baixa visão, utilizadores cegos com leitor de ecrã e navegação exclusiva por teclado).

O estilo visual combina **Minimalismo Funcional** com **Clareza Moderna**: fundo cinza muito claro (`#F5F7FB`), cartões brancos nítidos, azul principal confiante (`#365CF5`), texto azul-escuro de alto contraste (`#17233B`), áreas clicáveis generosas (mínimo 44px × 44px), contornos definidos e zero decoração supérflua.

## Colors

A paleta baseia-se num fundo neutro muito claro (`#F5F7FB`) para reduzir o encandeamento, cartões brancos (`#FFFFFF`) para agrupar informação com clareza, texto azul-escuro (`#17233B`) com rácio de contraste superior a 14:1 e azul principal (`#365CF5`) para ações primárias e estado ativo. O verde comunica exclusivamente respostas corretas e conclusões bem-sucedidas; o vermelho é reservado apenas para erros, validações falhadas e avisos urgentes (como tempo quase esgotado). Nenhuma informação é transmitida apenas pela cor: ícones e rótulos textuais acompanham sempre os estados.

```yaml
colors:
  primary: "#365CF5"
  on-primary: "#FFFFFF"
  primary-hover: "#214CE7"
  on-primary-hover: "#FFFFFF"
  primary-container: "#E8EDFF"
  on-primary-container: "#002289"
  secondary: "#4C5A9D"
  on-secondary: "#FFFFFF"
  secondary-container: "#EDF0FF"
  on-secondary-container: "#1B2A6B"
  success: "#137333"
  on-success: "#FFFFFF"
  success-container: "#E6F4EA"
  on-success-container: "#0D5325"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  error-container: "#FFDAD6"
  on-error-container: "#93000A"
  warning: "#B3261E"
  on-warning: "#FFFFFF"
  warning-container: "#FDECEC"
  on-warning-container: "#7A120E"
  background: "#F5F7FB"
  on-background: "#17233B"
  surface: "#F5F7FB"
  on-surface: "#17233B"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#F1F3FF"
  surface-container: "#E9EDFF"
  surface-container-high: "#DDE4FA"
  on-surface-variant: "#444D63"
  outline: "#5B657E"
  outline-variant: "#CFD6E6"
  inverse-surface: "#17233B"
  inverse-on-surface: "#F5F7FB"
```

## Typography

A tipografia utiliza **Libre Franklin** para títulos e cabeçalhos (estrutura geométrica clara e excelente distinção entre caracteres) e **Source Sans 3** para corpo de texto, enunciados, opções de resposta e controlos (abertura generosa, suporte completo a diacríticos do português europeu e legibilidade mantida até 200% de ampliação). **Source Code Pro** é usado para URLs partilháveis, códigos de acesso e atalhos de teclado.

```yaml
typography:
  display-md:
    fontFamily: "Libre Franklin"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  display-md-mobile:
    fontFamily: "Libre Franklin"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Libre Franklin"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Libre Franklin"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Libre Franklin"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Source Sans 3"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Source Sans 3"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Source Sans 3"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Source Sans 3"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Source Sans 3"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Source Sans 3"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.15px
  label-sm:
    fontFamily: "Source Sans 3"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.2px
  mono-md:
    fontFamily: "Source Code Pro"
    fontSize: 15px
    fontWeight: 500
    lineHeight: 22px
    letterSpacing: 0px
```

## Layout & Spacing

A grelha adapta-se de forma fluida: 4 colunas em telemóvel (margem de 16px), 8 colunas em tablet e 12 colunas centradas com largura máxima de `1160px` em computador (margem de 24px a 32px). O espaçamento segue uma escala estrita de múltiplos de `4px` e `8px`, garantindo respiro generoso entre secções e alvos táteis com altura mínima de `44px` (`48px` a `56px` em opções de resposta). Em telemóveis, o cabeçalho mantém o acesso à marca, navegação principal e botão «Acessibilidade» sem ocultar ações essenciais.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 40px
  page-margin: 24px
```

## Elevation & Depth

A hierarquia visual assenta em **camadas tonais e contornos nítidos de baixo contraste** em vez de sombras pesadas. O fundo da página (`#F5F7FB`) contrasta com cartões brancos (`#FFFFFF`) delimitados por um contorno de `1px` (`outline-variant`, `#CFD6E6`). Os estados de foco de teclado usam um anel visível de `3px` em azul principal (`#365CF5`) com deslocamento de `2px` para visibilidade imediata.

## Shapes

Cantos arredondados discretos e consistentes transmitem acolhimento sem parecerem informais: `8px` em botões, campos de texto e emblemas; `12px` em cartões e caixas de diálogo; `9999px` apenas em barras de progresso e etiquetas de estado.

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

As transições são breves, funcionais e respeitam integralmente `prefers-reduced-motion: reduce` bem como a opção «Reduzir animações» nas definições de acessibilidade. Apenas `opacity`, `transform` e cores sofrem transição.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tom de voz:** Claro, sereno, encorajador e direto em **português europeu** consistente. Evita jargão técnico e promessas de aprovação ou classificação garantida.
- **Capitalização:** Maiúscula apenas na primeira palavra de títulos, botões, separadores e etiquetas de formulário.
- **Terminologia fixa:** Usar sempre «simulado», «pergunta», «resposta», «duração», «resultados» e «Acessibilidade» (nunca «teste», «quiz», «questão» ou «acessibilidades»).
- **Rótulos de ação:** Verbos concretos que indicam o resultado («Começar simulado», «Guardar simulado», «Terminar simulado», «Copiar link», «Repor definições»).
- **Estados vazios e erros:** Explicam com clareza o que aconteceu e indicam o próximo passo exato (ex.: «Não foi possível guardar as alterações por falha de ligação. Verifique a ligação à internet e tente novamente.»).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Alert** → `@components/alert.html` — `alert-info`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
