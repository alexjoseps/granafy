<p align="center">
  <img src="img/granafy-logo.svg" alt="Granafy" width="280">
</p>

# Granafy · Lista de receitas

Tela **Lista de receitas** da Granafy, fintech para controlar receitas, gastos, dívidas e investimentos e planejar metas financeiras. A tela faz parte do épico **Gestão de receitas financeiras** e implementa o caso de uso *Listar receitas*, estendido por *Filtrar receitas por período*.

O símbolo é o "G" de Granafy com um broto saindo da ponta: a grana que cresce.

## Sobre o nome

**Granafy** junta "grana", a gíria brasileira para dinheiro, com o sufixo *-fy*, comum em produtos digitais ("tornar", "transformar em"). A ideia é *dar forma à sua grana*: transformar entradas soltas de dinheiro em controle, planejamento e metas, para o usuário ganhar conforto e qualidade de vida. O tom é próximo e descomplicado, de startup brasileira, e o verde da paleta Magic Mint reforça a ideia de dinheiro que cresce.

## Atividade

| | |
|---|---|
| **Aluno** | Alex José Pires de Souza |
| **RM** | 576214 |
| **Curso** | Análise e Desenvolvimento de Sistemas – FIAP |
| **Fase** | Fase 4 – View · "Muito estilo sem sofrimento e Rede Social dos Desenvolvedores" |

## Tecnologias

- **HTML5** semântico e acessível (sem JavaScript)
- **Tailwind CSS v4**, compilado pelo Tailwind CLI
- **Google Fonts:** Roboto e Material Symbols Outlined

## Como executar

Abra o arquivo `index.html` no navegador. O CSS já vem compilado em `css/style.css`, então não é preciso instalar nada nem rodar servidor.

> As fontes vêm do Google Fonts e precisam de internet. Sem conexão, o texto usa a fonte do sistema e o layout continua íntegro.

## Como recompilar o CSS

Só é preciso para quem for alterar o `index.html` ou o `src/input.css`. Requer Node.js.

```bash
npm install
npm run build   # gera css/style.css minificado
npm run dev     # recompila a cada alteração (watch)
```

## Como gerar o pacote de entrega

```bash
npm run dist
```

Recompila o CSS e monta a pasta `dist/` só com os arquivos da tela (`index.html`, `css/` e `img/`), pronta para compactar. A `dist/` é gerada, por isso fica fora do Git.

## Estrutura de pastas

```
granafy/
├── index.html          # a tela
├── css/
│   └── style.css       # gerado pelo Tailwind (versionado)
├── src/
│   └── input.css       # tokens do tema + CSS mínimo (único CSS escrito à mão)
├── img/
│   ├── granafy-logo.svg          # logotipo horizontal (fundo claro)
│   ├── granafy-logo-negativo.svg # logotipo para fundo escuro (reserva)
│   └── granafy-simbolo.svg       # símbolo / favicon
├── scripts/
│   └── dist.mjs        # monta a pasta dist/ (npm run dist)
├── package.json
└── package-lock.json
```

## Identidade visual

- **Componentes:** seguem o Material Design 3 em tema claro: menu lateral (navigation drawer), que no mobile vira barra de navegação inferior, botões filled e tonal, campos outlined com rótulo flutuante, cards e tabela.
- **Cores:** paleta da marca **Magic Mint** (`magic-mint-50` a `950`), declarada uma única vez no `@theme` do Tailwind. O HTML usa apenas **tokens semânticos** (`bg-primary`, `bg-surface-container-low`, `text-on-surface-variant`…), que apontam para a escala. Trocar um tom exige mudar uma linha. Todos os pares de texto e fundo atendem ao contraste WCAG AA (4,5:1).
- **Tipografia:** Roboto, na escala do M3. O Headline L (32/40) é um token próprio (`text-headline-l`); os demais estilos usam a escala padrão do Tailwind.
- **Forma:** grid de 8px; raios de 16px (cards e tabela), 4px (campos) e pílula (botões e itens do menu).
- **CSS próprio mínimo:** `src/input.css` contém só os tokens (`@theme`), a classe de ícones (`@utility icon` e `icon-filled`) e uma variante para o botão nativo do calendário (`@custom-variant date-picker`). Todo o layout e o estilo estão em classes do Tailwind no HTML.

## Responsividade

Mobile-first, testada em 360, 768, 1024 e 1440px, sem rolagem horizontal.

| Área | Mobile | Tablet (`md`) | Desktop (`lg`) |
|---|---|---|---|
| Menu | barra inferior fixa | barra inferior fixa | menu lateral de 280px |
| Cabeçalho | título e botão empilhados | lado a lado | lado a lado |
| Cards | 1 coluna | 2 colunas | 2 colunas |
| Filtro | campos empilhados | em linha | em linha |
| Tabela | cada linha vira um card | tabela | tabela |

## Prints

### Desktop

<!-- Adicionar o print da tela em 1440px -->

### Mobile

<!-- Adicionar o print da tela em 360px -->
