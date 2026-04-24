# Raízes Locais — Diagrama de Navegação do Site

```mermaid
graph TD
    HOME["🏠 index.html<br><b>Home</b>"]
    IMPACTO["🌍 impacto.html<br><b>Impacto</b>"]
    BENEFICIOS["🥦 beneficios.html<br><b>Benefícios</b>"]
    GUIA["📖 guia.html<br><b>Guia Prático</b>"]
    SOBRE["👥 sobre.html<br><b>Sobre</b>"]
    E404["⚠️ 404.html<br><b>Página não encontrada</b>"]

    %% Navegação global (cabeçalho + rodapé) — todas as páginas se conectam entre si
    HOME <--> IMPACTO
    HOME <--> BENEFICIOS
    HOME <--> GUIA
    HOME <--> SOBRE
    IMPACTO <--> BENEFICIOS
    IMPACTO <--> GUIA
    IMPACTO <--> SOBRE
    BENEFICIOS <--> GUIA
    BENEFICIOS <--> SOBRE
    GUIA <--> SOBRE

    %% Links de CTA específicos da Home
    HOME -- "CTA: Veja o Impacto" --> IMPACTO
    HOME -- "CTA: Guia Prático" --> GUIA

    %% 404 redireciona para a Home
    E404 -- "CTA: Voltar para a Home" --> HOME

    %% 404 também possui navegação completa
    E404 -.-> HOME
    E404 -.-> IMPACTO
    E404 -.-> BENEFICIOS
    E404 -.-> GUIA
    E404 -.-> SOBRE

    %% Estilização
    classDef main fill:#2d6a4f,stroke:#1b4332,color:#fff,stroke-width:2px
    classDef page fill:#52b788,stroke:#2d6a4f,color:#fff,stroke-width:1px
    classDef error fill:#e76f51,stroke:#b7472a,color:#fff,stroke-width:1px

    class HOME main
    class IMPACTO,BENEFICIOS,GUIA,SOBRE page
    class E404 error
```

## Legenda

| Estilo da linha         | Significado                                                        |
| ----------------------- | ------------------------------------------------------------------ |
| `◄──►` sólida           | Link bidirecional via navegação compartilhada (cabeçalho e rodapé) |
| `──►` sólida com rótulo | Botão de CTA (chamada para ação) específico da página              |
| `- - ►` tracejada       | Navegação disponível, porém secundária (página 404)                |
