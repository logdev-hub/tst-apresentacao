# Apresentacao TST - Oratoria, Postura e Slides Profissionais

Aplicacao web em formato de apresentacao interativa para aula de Tecnicas de Apresentacao, Oratoria, Postura Profissional e Montagem de Slides, voltada para alunos do curso Tecnico em Seguranca do Trabalho.

## Objetivo

Ensinar alunos de TST a montar apresentacoes profissionais, conduzir DDS, apresentar indicadores, explicar riscos, controlar nervosismo, usar postura corporal adequada e comunicar mensagens de seguranca com clareza e autoridade.

## Como executar

Abra o arquivo `index.html` no navegador.

Opcionalmente, execute um servidor local dentro da pasta do projeto:

```bash
python -m http.server 8000
```

Depois acesse:

```text
http://localhost:8000
```

## Estrutura

```text
apresentacao-tst/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── imagens/
│   │   └── hero-industrial.png
│   ├── icones/
│   └── exemplos/
│       └── prompt-tst-apresentacao.txt
└── README.md
```

## Recursos da aplicacao

- 35 slides completos.
- Navegacao por botoes e teclado.
- Barra de progresso.
- Contador de slides.
- Botao de tela cheia.
- Botao de impressao/PDF.
- Modo apresentacao.
- Cronometro com indicador visual de tempo de fala.
- Cards clicaveis.
- Comparacoes de slide ruim x slide profissional.
- Timeline visual.
- Mini dashboard de indicadores de acidentes.
- Secoes expansivas.
- Simulador de ritmo de fala.
- Simulacao interativa "O que voce faria?".
- Quiz funcional com 10 perguntas e pontuacao.
- Checklist final de preparacao.
- Gravacao da aula incorporada de forma responsiva.
- Prompt em TXT para download como apoio a construcao de mini apresentacoes.
- Layout responsivo.
- Estilo corporativo industrial com paleta de seguranca.

## Navegacao

- `Seta direita`, `PageDown` ou `Espaco`: proximo slide.
- `Seta esquerda` ou `PageUp`: slide anterior.
- `Home`: primeiro slide.
- `End`: ultimo slide.
- Botao de impressao: permite salvar em PDF pelo navegador.
- Botao de tela cheia: ideal para projetor.

## Personalizacao

Edite o conteudo dos slides em `index.html`.

Principais pontos de ajuste:

- Titulos e textos dos slides.
- Perguntas e respostas do quiz.
- Rubrica de avaliacao.
- Casos praticos.
- Checklist final.
- Arquivo de apoio em `assets/exemplos/prompt-tst-apresentacao.txt`.
- Imagem de capa em `assets/imagens/hero-industrial.png`.

Edite a identidade visual em `css/style.css`.

Variaveis principais:

```css
:root {
  --navy-900: #0b1b33;
  --orange: #f97316;
  --yellow: #facc15;
  --green: #16a34a;
}
```

Edite comportamentos interativos em `js/script.js`.

## Sugestoes pedagogicas

Use a apresentacao em tres momentos:

1. Exposicao guiada: avance pelos slides explicando conceitos e exemplos.
2. Pratica orientada: aplique os casos, cards, simulador e checklist.
3. Avaliacao: use a dinamica em grupo, a rubrica e o quiz.

Para uma aula de 2 horas:

- 20 min: introducao e montagem de slides.
- 25 min: oratoria e controle de nervosismo.
- 20 min: postura e comunicacao nao verbal.
- 20 min: casos praticos e simulacao.
- 25 min: atividade em grupo.
- 10 min: quiz e fechamento.

## Formas de uso em aula

- DDS: usar slides 2, 3, 13, 15, 24 e 32.
- Treinamento de EPI: usar slides 9, 11, 25 e checklist final.
- SIPAT: usar slides 18, 27 e 29.
- Apresentacao para lideranca: usar slides 10, 26 e 30.
- Oficina de slides: usar slides 5 a 11.
- Oficina de fala: usar slides 12 a 18.
- Oficina de postura: usar slides 19 a 23.
- Planejamento com IA: usar slide 35 como apoio para criar, ensaiar e aperfeicoar mini apresentacoes.

## Dependencias

A aplicacao usa CDN para:

- Bootstrap 5.
- Bootstrap Icons.

Sem instalacao de pacotes ou build.

## Observacoes

O material foi projetado como treinamento corporativo visual, com foco em aplicacao real do Tecnico em Seguranca do Trabalho. Os exemplos podem ser adaptados para a realidade da empresa, escola tecnica ou centro de treinamento.
