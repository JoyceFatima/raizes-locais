# Relatório Técnico do Desenvolvimento Web — Projeto Raízes Locais

## 1. Introdução

O presente relatório tem como objetivo documentar, de forma didática e detalhada, a estrutura técnica do site **Raízes Locais**, desenvolvido como parte de um Trabalho de Conclusão de Curso (TCC). O projeto consiste em um site institucional estático voltado à conscientização sobre alimentação sustentável, orgânica e local no contexto brasileiro.

O site foi construído utilizando exclusivamente as três tecnologias fundamentais da web: **HTML5**, **CSS3** e **JavaScript**, sem o uso de frameworks ou bibliotecas externas, o que reforça o caráter acadêmico e o domínio das bases do desenvolvimento front-end.

---

## 2. Tecnologias Utilizadas

| Tecnologia   | Versão / Especificação | Finalidade                                        |
| ------------ | ---------------------- | ------------------------------------------------- |
| HTML         | HTML5                  | Estruturação semântica de todas as páginas        |
| CSS          | CSS3                   | Estilização visual, layout responsivo e animações |
| JavaScript   | ES6+ (Vanilla)         | Interatividade do menu de navegação mobile        |
| Google Fonts | Outfit + Inter         | Tipografia personalizada                          |

Não foram utilizados frameworks como Bootstrap, React ou similares. Toda a estilização e responsividade foi implementada manualmente, demonstrando compreensão dos fundamentos de CSS moderno.

---

## 3. Estrutura de Arquivos do Projeto

O projeto segue uma organização de diretórios simples e padronizada, separando os arquivos por tipo de conteúdo:

```
raizes-locais/
├── index.html              → Página inicial (Home)
├── impacto.html            → Página "O Impacto no Nosso Prato"
├── beneficios.html         → Página "Benefícios da Alimentação Local"
├── guia.html               → Página "Guia Prático: Da Terra ao Prato"
├── sobre.html              → Página "Sobre o Projeto"
├── 404.html                → Página de erro (não encontrada)
├── css/
│   └── style.css           → Folha de estilos única (762 linhas)
├── js/
│   └── main.js             → Script de interatividade (13 linhas)
├── images/                 → 17 imagens utilizadas no conteúdo
│   ├── hero_img.png
│   ├── nutrientes.png
│   ├── carbono.png
│   └── (demais imagens...)
└── videos/                 → Diretório reservado para vídeos (vazio)
```

O projeto totaliza **1.681 linhas de código** distribuídas entre 8 arquivos de código-fonte.

---

## 4. Arquitetura HTML — Estrutura Semântica das Páginas

### 4.1 Modelo estrutural comum

Todas as seis páginas do site seguem um modelo estrutural idêntico, garantindo consistência na experiência do usuário e facilitando a manutenção do código. A estrutura base é composta por:

```html
<!doctype html>
<html lang="pt-BR">
  <head>
    <!-- Meta tags de charset, viewport, descrição e Open Graph -->
    <!-- Título da página -->
    <!-- Link para a folha de estilos -->
  </head>
  <body>
    <!-- Link de acessibilidade: "Pular para o conteúdo" -->
    <header><!-- Cabeçalho com navegação principal --></header>
    <main><!-- Conteúdo específico de cada página --></main>
    <footer><!-- Rodapé com navegação secundária --></footer>
    <!-- Referência ao arquivo JavaScript -->
  </body>
</html>
```

Essa padronização segue as boas práticas de desenvolvimento web, onde os elementos semânticos do HTML5 (`<header>`, `<main>`, `<footer>`, `<nav>`, `<section>`, `<article>`, `<figure>`) são utilizados para dar significado ao conteúdo, beneficiando tanto a acessibilidade quanto o posicionamento em mecanismos de busca (SEO).

### 4.2 Cabeçalho e navegação

O cabeçalho é compartilhado por todas as páginas e contém:

- **Logotipo textual** ("Raízes Locais") que funciona como link para a Home.
- **Menu de navegação** com cinco itens: Home, Impacto, Benefícios, Guia Prático e Sobre.
- **Botão hamburguer** para dispositivos móveis, que exibe e oculta o menu ao ser clicado.
- A página ativa é destacada visualmente através da classe CSS `site-nav__link--active`.

### 4.3 Rodapé

O rodapé repete os mesmos cinco links de navegação do cabeçalho (navegação secundária) e exibe os créditos do projeto: "© 2025 Raízes Locais — Projeto Acadêmico".

---

## 5. Descrição Individual das Páginas

### 5.1 Home (`index.html`) — 121 linhas

A página inicial é o ponto de entrada do site e possui três seções principais:

1. **Hero Banner**: Seção de destaque visual que ocupa 80% da altura da tela. Utiliza um GIF animado como imagem de fundo, sobreposto por um gradiente verde semitransparente (overlay). Exibe o slogan do projeto ("Descasque mais, desembale menos") e um subtítulo convidativo. Uma imagem estática (`hero_img.png`) serve como fallback caso o GIF não carregue.

2. **Texto introdutório**: Apresenta a proposta do projeto em dois parágrafos, explicando o conceito de alimentação sustentável e a motivação por trás do Raízes Locais.

3. **Chamada para ação (CTA)**: Seção com fundo em gradiente verde contendo dois botões que direcionam o visitante para as páginas de Impacto e Guia Prático.

### 5.2 Impacto (`impacto.html`) — 190 linhas

Página dedicada à apresentação de dados sobre o cenário alimentar brasileiro. Divide-se em duas seções:

1. **Uso de Agrotóxicos no Brasil**: Texto contextual acompanhado de dois gráficos de barras construídos inteiramente com CSS (sem bibliotecas de gráficos). O primeiro mostra a evolução do consumo de agrotóxicos entre 2017 e 2023. O segundo apresenta o número de novos agrotóxicos registrados por ano entre 2018 e 2022.

2. **Desperdício de Alimentos**: Texto explicativo seguido de um gráfico de barras que ilustra a distribuição do desperdício por etapa da cadeia produtiva (produção, varejo e consumidor).

Cada gráfico é implementado como um elemento `<figure>` com legenda (`<figcaption>`), texto alternativo descritivo para acessibilidade e citação da fonte dos dados (`<cite>`).

### 5.3 Benefícios (`beneficios.html`) — 154 linhas

Apresenta os benefícios da alimentação local e orgânica organizados em duas categorias:

1. **Benefícios para a Saúde** (3 cards): Mais nutrientes no prato, menos agrotóxicos no organismo e alimentação mais diversificada.

2. **Benefícios para o Meio Ambiente** (2 cards): Redução da pegada de carbono e preservação do solo e da água.

Cada benefício é apresentado em um componente de card com imagem ilustrativa, título e texto descritivo.

### 5.4 Guia Prático (`guia.html`) — 226 linhas

É a página mais extensa do site, com 9 cards distribuídos em três seções temáticas:

1. **Higienização de Vegetais e Frutas** (3 cards): Orientações sobre lavagem em água corrente, uso de hipoclorito de sódio e solução de vinagre.

2. **Receitas com Cascas e Talos** (3 cards): Receitas práticas de bolo de casca de banana, chips de casca de abóbora e farofa de talos e folhas.

3. **Como Encontrar Produtores Locais** (3 cards): Dicas sobre feiras livres, grupos de CSA (Comunidade que Sustenta a Agricultura) e uso de redes sociais e aplicativos.

### 5.5 Sobre (`sobre.html`) — 133 linhas

Página institucional dividida em duas seções:

1. **Descrição do projeto**: Dois parágrafos que contextualizam o Raízes Locais como projeto acadêmico voltado ao desenvolvimento sustentável e à conscientização alimentar.

2. **Equipe**: Apresentação dos quatro integrantes do grupo (Livia Shimizu, Guilherme, Joyce de Fatima e João), todos identificados como estudantes da UNIP. Utiliza uma variante visual do card (`card--profile`) com layout centralizado.

### 5.6 Página 404 (`404.html`) — 82 linhas

Página de erro exibida quando o visitante acessa uma URL inexistente. Contém apenas uma mensagem informativa e um botão de retorno à Home. É a página mais simples do projeto.

---

## 6. Folha de Estilos (`css/style.css`) — 762 linhas

### 6.1 Organização do CSS

O arquivo CSS é único e centralizado, organizado em blocos temáticos claramente comentados:

| Bloco                   | Conteúdo                                                                         |
| ----------------------- | -------------------------------------------------------------------------------- |
| Importação de fontes    | Carregamento das fontes Outfit e Inter via Google Fonts                          |
| Variáveis CSS (`:root`) | Definição de toda a paleta de cores, tipografia, espaçamentos e tokens de design |
| Reset e estilos base    | Normalização de margens, box-sizing e estilos padrão de texto                    |
| Layout do cabeçalho     | Navbar com efeito glassmorphism (fundo translúcido com desfoque)                 |
| Menu hamburguer         | Botão animado com transições CSS para abrir/fechar                               |
| Conteúdo principal      | Container centralizado com largura máxima de 1200px                              |
| Rodapé                  | Fundo verde escuro com bordas arredondadas superiores                            |
| Hero banner             | Seção de destaque com imagem/GIF de fundo e overlay em gradiente                 |
| Componente card         | Cards com sombra, hover com elevação e zoom na imagem                            |
| Card de perfil          | Variante do card para exibição de membros da equipe                              |
| Componente CTA          | Seção de chamada para ação com gradiente e botões estilizados                    |
| Gráficos CSS            | Barras animadas com altura controlada por variáveis CSS                          |
| Utilitários             | Link de acessibilidade skip-to-content                                           |
| Media queries           | Breakpoints para tablet (768px) e desktop (1024px)                               |

### 6.2 Variáveis CSS (Custom Properties)

O projeto utiliza variáveis CSS definidas no seletor `:root` para centralizar todas as decisões de design em um único local. Isso facilita a manutenção e garante consistência visual em todo o site. As principais categorias de variáveis são:

- **Cores**: Paleta baseada em tons de verde (`--color-primary: #1b4332`, `--color-secondary: #2d6a4f`) com laranja como cor de destaque (`--color-accent: #fca311`).
- **Tipografia**: Duas famílias tipográficas — Outfit para títulos e Inter para corpo de texto — com escala de tamanhos de `0.875rem` a `4.5rem`.
- **Espaçamento**: Escala progressiva de `0.5rem` a `6rem` para margens e paddings consistentes.
- **Componentes**: Tokens para bordas arredondadas, sombras de cards e velocidade de transições.

### 6.3 Responsividade

O site adota a abordagem **mobile-first**, onde os estilos base são escritos para telas pequenas e as media queries adicionam ajustes para telas maiores:

- **Mobile (padrão)**: Menu hamburguer visível, cards em coluna única, layout vertical.
- **Tablet (a partir de 768px)**: Menu horizontal fixo, grid de cards em 2 colunas, botões de CTA lado a lado.
- **Desktop (a partir de 1024px)**: Grid de cards em 3 colunas, gráficos com espaçamento ampliado.

### 6.4 Animações CSS

O site utiliza quatro animações CSS para enriquecer a experiência visual:

| Animação     | Aplicação            | Efeito                                          |
| ------------ | -------------------- | ----------------------------------------------- |
| `fadeInUp`   | Seções de conteúdo   | Elementos surgem de baixo para cima ao carregar |
| `fadeInDown` | Conteúdo do hero     | Título e subtítulo descem suavemente            |
| `growBar`    | Barras dos gráficos  | Barras crescem de 0 até o valor definido        |
| `fadeIn`     | Valores dos gráficos | Números aparecem após as barras crescerem       |

### 6.5 Técnicas visuais de destaque

- **Glassmorphism**: O cabeçalho utiliza `backdrop-filter: blur(12px)` com fundo semitransparente, criando um efeito de vidro fosco moderno.
- **Gráficos em CSS puro**: Os gráficos de barras da página de Impacto são construídos sem JavaScript ou bibliotecas externas, utilizando `flexbox`, variáveis CSS (`--bar-value`) e a animação `growBar`.
- **Metodologia BEM**: A nomenclatura de classes segue o padrão BEM (Block Element Modifier), como `site-nav__link--active`, garantindo organização e previsibilidade no CSS.

---

## 7. JavaScript (`js/main.js`) — 13 linhas

O projeto utiliza um único arquivo JavaScript com uma única responsabilidade: controlar a abertura e o fechamento do menu de navegação em dispositivos móveis.

O funcionamento é o seguinte:

1. Ao carregar a página, o script localiza o botão hamburguer e a lista de navegação.
2. Quando o usuário clica no botão, o script alterna três estados:
   - O atributo `aria-expanded` do botão (de `true` para `false` e vice-versa), informando tecnologias assistivas sobre o estado do menu.
   - A classe `site-nav__list--open` na lista, que controla sua visibilidade via CSS.
   - A classe `site-nav__toggle--active` no botão, que aciona a animação de transformação do ícone hamburguer em "X".

A escolha por JavaScript puro (Vanilla JS), sem dependência de jQuery ou outras bibliotecas, reflete a proposta acadêmica do projeto de demonstrar domínio dos fundamentos da linguagem.

---

## 8. Acessibilidade

O projeto implementa diversas práticas de acessibilidade web:

| Recurso             | Implementação                                                                         |
| ------------------- | ------------------------------------------------------------------------------------- |
| Idioma da página    | Atributo `lang="pt-BR"` no elemento `<html>`                                          |
| Skip link           | Link "Pular para o conteúdo" no topo de todas as páginas                              |
| Navegação semântica | Elementos `<nav>` com `aria-label` descritivo                                         |
| Menu acessível      | Atributo `aria-expanded` atualizado dinamicamente via JS                              |
| Imagens             | Atributo `alt` descritivo em todas as tags `<img>`                                    |
| Gráficos            | `role="img"`, `aria-label` e texto alternativo descritivo                             |
| Carregamento        | Atributo `loading="lazy"` nas imagens de conteúdo                                     |
| Estrutura semântica | Uso correto de `<header>`, `<main>`, `<footer>`, `<section>`, `<article>`, `<figure>` |

---

## 9. SEO (Otimização para Mecanismos de Busca)

Cada página inclui meta tags otimizadas para mecanismos de busca e compartilhamento em redes sociais:

- `<meta name="description">` com descrição única por página.
- Tags **Open Graph** (`og:title`, `og:description`, `og:type`, `og:url`) para pré-visualização em redes sociais.
- Títulos únicos e descritivos no formato "Página | Raízes Locais".
- Estrutura semântica com hierarquia correta de headings (`h1` → `h2` → `h3`).

---

## 10. Considerações Finais

O site Raízes Locais foi desenvolvido com foco em boas práticas de desenvolvimento web, priorizando código limpo, semântica HTML, responsividade, acessibilidade e performance. A ausência de frameworks reforça o objetivo acadêmico de demonstrar domínio das tecnologias fundamentais da web.

O projeto totaliza 1.681 linhas de código distribuídas em 6 páginas HTML, 1 arquivo CSS e 1 arquivo JavaScript, formando um site completo, funcional e visualmente coeso sobre alimentação sustentável no Brasil.
