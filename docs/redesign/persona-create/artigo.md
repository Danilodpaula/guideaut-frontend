# Fase 6 — Subsídios para o artigo (HCII 2027)

Rota analisada: `/persona/create` (wizard PersonAut, 13 passos, 2 modelos) — GuideAut, ferramenta de apoio à especificação de personas autistas por professores/profissionais.

## Design Rationale (um parágrafo por decisão principal)

**G1 — Semântica e teclado dos elementos de apoio (P-02, P-03, P-10).** Os dialogs explicativos sobre modelos de persona, tipos de linguagem (verbal/não verbal/ecolálica) e níveis de suporte — conteúdo sensível e tecnicamente correto sobre autismo — eram inacessíveis por teclado porque seus _triggers_ eram `<i>` estilizados. Convertê-los em botões reais preserva o conteúdo e alinha a interação com WCAG 2.1.1/4.1.2. O mesmo princípio guiou a associação programática de rótulos aos `SelectTrigger` (axe havia flagado `button-name` crítico em todos os selects do passo demográfico): no padrão shadcn/Radix, o `htmlFor` do Label não alcança o botão-função do combobox, e a associação precisa ser explicitada. A decisão preferiu rótulo associado por `id`/`aria-label` em vez de rótulos visuais novos, para não duplicar texto e não alterar a hierarquia visual aprovada.

**G2 — Feedback de validação como "resumo + foco" (P-04, P-05, P-12).** A validação ocorre no submit (zod) e os erros eram exibidos como um único `<p>` vermelho fora do formulário, sinalizando apenas o primeiro problema. O padrão adotado — resumo com `role="alert"`, lista integral e foco movido para o resumo — segue as recomendações de mensagens de erro de formulário (WCAG 3.3.1/3.3.3) e reduz a carga de memória de trabalhar em um wizard de 13 passos: o usuário não precisa caçar em qual página está o conflito, pois cada mensagem cai no passo correspondente. Complementarmente, o motivo do botão Próximo desabilitado e o nome da página bloqueada no toast ("Complete before moving on: Choose Model") eliminam dois pontos de adivinhação (Nielsen #6 e #9).

**G3 — Contraste e estado no stepper (P-01, P-06).** O azul de marca `#20B4F8` contrastava 2,24:1 com o fundo — abaixo do AA em seus usos de texto. A decisão não foi remover a cor da marca, e sim definir _tokens_ dedicados (`--step-active`, `--step-active-foreground`, `--muted-strong-foreground`) que derivam da mesma matiz em luminância AA (5,3:1 em claro; texto escuro sobre o azul claro em escuro, ~8:1). Isso preserva a identidade visual (a cor azul segue presente, inclusive nos CTAs da rota) e resolveu todos os nós de contraste no escopo da rota, deixando documentado que os restantes (logo do header, footer) pertencem ao layout global. No stepper, o número do passo isolado (rótulos ocultos em mobile, 13 botões numerados) não comunique progresso: passos completos passaram a exibir ✓ (com estado anunciável por conteúdo + sr-only, em vez de `aria-label`, para não violar `label-content-name-mismatch`), e `aria-current="step"` substitui o uso indevido de `"page"`.

**G4 — Reflow das listas duplas (P-08).** As páginas de "Atividades/Aspectos" apresentam duas listas lado a lado (opções sugeridas × selecionadas). As colunas de 300 px fixos transbordavam horizontalmente em 375 px (evidência de screenshot), empurrando a lista "selecionados" para fora da viewport — violação de WCAG 1.4.10 e problema direto de tarefa (adicionar/remove exigem enxergar as duas colunas). O grid `1 col (mobile) / 2 col (sm+)` com largura fluida elimina o scroll horizontal sem mudar o modelo mental da tarefa.

**G6 — Instrução sem mecanismo e hierarquia no bem-vindo (P-11).** O parágrafo único de ~900 caracteres misturava instrução e descrição dos dois modelos. Separar em blocos com título ("Modelo 1 / Modelo 2") reduz o custo de leitura e dá ancoragem visual (Gestalt de proximidade); trocar "clique no botão" por "use o botão Próximo, abaixo" segue o critério de instrução independente de dispositivo (WCAG 1.4.1) e ajuda o usuário de teclado, que percorre o form via Tab.

**G7 — Rascunho persistido (P-13).** Perder 13 passos por navegar ao menu era o erro mais destrutivo da rota (Nielsen #5: prevenção). A persistência em `sessionStorage` com hidratação no retorno (toast com ação "Descartar") mantém o escopo da aba e evita ressurectir dados antigos em sessões de dias; a limpeza ocorre no submit bem-sucedido (`onSaved`). A decisão entre persistir × dialog de confirmação na saída foi pela persistência: confirmar toda saída adicionaria um diálogo a cada toque no menu (fadiga), enquanto persistir silenciosamente torna a saída reversível "de graça".

**G9 — Code splitting por rota (P-15).** Motivado pelos 417 KiB de JS não usado (Lighthouse) e pelo chunk único >500 kB. O resultado medido revelou um trade-off: LCP piorou (0,9s→5,3s sob slow 4G) porque a rota passa a ter uma cascata de requisições; JS não usado caiu 33%. A decisão registrou-se com a mitigação (preload da rota inicial) como trabalho futuro — exemplo de decisão que precisa de medição em duas condições para o artigo.

## Hipóteses testáveis (proposta de avaliação com usuários)

**H1 — Acesso ao conteúdo de apoio pelos dialogs:** com triggers acessíveis, participantes de teclado-only completam a consulta "qual a diferença entre os modelos?" com sucesso >90% (antes: impossível sem mouse). _Métrica:_ taxa de sucesso, tempo até abrir o dialog.

**H2 — Recuperação de erro de validação:** com o resumo integral focado, participantes corrigem um erro de validação em ≤1 tentativa adicional (antes: precisavam adivinhar o passo conflitante). _Métrica:_ número de tentativas de submit, tempo de correção.

**H3 — Orientação no wizard:** o stepper com ✓/estado e toast com nome da página reduz o tempo de retomada após interrupção (voltar a um passo específico). _Método:_ tarefa de "ir para X e continuar", medidas de tempo e desvios.

**H4 — Rascunho:** participantes que navegam incidentalmente ao menu retomam o fluxo sem re-trabalho (antes: perda total). _Métrica:_ taxa de retomada com dados integrais; SUS da funcionalidade.

**H5 — Reflow mobile:** em 375 px, a tarefa "adicionar 2 opções sugeridas e remover 1" é concluída sem scroll horizontal percebido. _Métrica:_ taxa de sucesso, itens fora da viewport.

**Plano de avaliação sugerido:** estudo within-subject (antes × depois) ou entre-grupos com balanceamento; 12–16 participantes (professores/terapeutas habituados a formulários estruturados, perfis diversos de experiência); roteiro com 4–5 tarefas cobrindo H1–H5; instrumentos: taxa de sucesso por tarefa, tempo, erros, SUS, NASA-TLX por condição; registro por vídeo com cronometria. A rota é adequada a participantes neurodivergentes se o protocolo previsto (pausas, instruções escritas, ambiente previsível) for seguido — o que reforça o alinhamento temático do artigo.

## 3–5 contribuições possíveis

1. **Acessibilidade funcional de wizards longos para especificação de personas** — padrão "stepper com estado completo por conteúdo" com tokens de contraste derivados da cor de marca (aplicável a Empathy/Script, irmãs do módulo).
2. **Estratégia de validação em submit para formulários guiados** — resumo `role="alert"` com foco e mapeamento erro→passo, medido antes/depois.
3. **Persistência de rascunho na sessão como prevenção de erro em fluxos longos** — desenho do contrato `onSaved`/descarta-ação no toast de retomada.
4. **Trade-off medido de code splitting em apps Vite/React com bundles de domínio (html2pdf)** — evidência de que lazy por rota melhora JS não usado mas piora LCP em slow 4G; contraponto à prática comum de "code splitting = sempre melhor".
5. **Método de medição replicável antes/depois com sessão autenticada mockada** (Playwright + axe + Lighthouse com perfil CDP) — protocolo reprodutível para estudos de IHC em rotas protegidas por login.

## Temas de trabalhos relacionados a pesquisar

- Web Content Accessibility Guidelines (WCAG 2.2) — critérios 1.4.10 (reflow), 1.4.3 (contraste), 3.3.1/3.3.3 (erro em formulários), 2.4 (foco/ordem de foco).
- Pesquisas sobre acessibilidade de _steppers/wizards_ e formulários multi-etapa; mensagens de erro em formulários (validação no submit vs. inline).
- _Inclusive design_ e ferramentas de apoio à criação de personas; estudos que envolvem personas de grupos sub-representados (autismo) e sensibilidade linguística.
- Métricas de formulários web (taxa de sucesso, tempo, erros; heurísticas de Nielsen aplicadas a wizards).
- Performance web percebida: impactos de code splitting e modulePreload em métricas Core Web Vitals (LCP, TBT/TTI) sob _throttling_.
- Prototipagem e avaliação com usuários de interfaces bilíngues (pt-BR/EN) em contextos educacionais.
- Uso de _design tokens_ semânticos para manter AA preservando identidade visual de marca.

---

# Iteração 2 — UI e UX de interação (2026-12-17)

Com a camada de acessibilidade fechada na iteração 1, a iteração 2 ataca a **arquitetura de interação** do wizard: navegação, fricção e feedback. Diagnóstico em `diagnostico-iteracao-2.md` (P-17..P-30), comparação em `comparacao-iteracao-2.md`.

## Design Rationale (decisões principais)

1. **Fases no lugar de 13 passos** (P-17): o agrupamento em 5 fases com conectores explora a Lei de Hick (5 decisões de nível 1 < 13 opções de mesmo peso) e a Gestalt (proximidade codifica grupos); no mobile, "Passo X de Y" + barra de progresso + menu de fases troca a memória do número do passo por reconhecimento (Nielsen #6), medida pelo desaparecimento completa das 9 paradas de Tab em pills numerados.
2. **Escolha do modelo com mapeamento direto** (P-18): radio-cards com prévia das seções de saída tornam a consequência da escolha visível ANTES de escolher (previews, Nielsen #6) e eliminam um passo do wizard; o mesmo conteúdo continua disponível no dialog de ajuda (redundância de canais).
3. **Custo de interação** (P-19/P-20): adicionar em 1 clique (o item migra de coluna e a correspondência entre listas é visível) e Enter para submeter o que se digita seguem a convenção de web forms e a Lei de Fitts; a confirmação explícita foi preservada só em ações destrutivas (remover).
4. **Cor como estado** (P-21): o "Inclua ao menos 1 opção!" vermelho permanente passou a sinalizar estado (vermelho=incompleto, contador=atendido), evitando alarm fatigue que descredencia o erro real.
5. **Reparo cedo em vez de tardio** (P-23/P-26): validação inline em blur nos campos demográficos aproxima a descoberta do erro da ação que o causou (Nielsen #9); a dica visível do Next desabilitado transforma um estado bloqueado e silencioso em um estado explicado (WCAG est. 3.3.2).
6. **Continuidade da navegação** (P-24): scroll+anúncio na troca de passo mantém o contexto (Nielsen #1) e respeita `prefers-reduced-motion`.
7. **A confirmação como produto** (P-27/P-28): a saída final passou a se comportar como conteúdo responsivo (cartões com altura por conteúdo, header compacto) e quando há pendências a página explica e oferece atalho — em vez de apenas desabilitar o Submit.

## Hipóteses testáveis (acréscimos)

- **H-2b (P-17):** com o stepper em fases + header compacto, usuários de mobile localizam o próprio passo sem tocar em elementos de navegação (taxa de acerto em pergunta "onde você está" > condição com 12 quadrados numerados).
- **H-2c (P-18/P-19):** o custo de interação para criar uma persona Modelo 1 cai mensuravelmente (clicks/taps e tempo por passo de lista), com taxa de sucesso mantida.
- **H-2d (P-23):** erros demográficos são corrigidos no próprio passo (log de correção antes de avançar) com frequência maior do que erros descobertos no submit final.
- **H-2e (P-26/P-28):** situações de "botão desabilitado" geram menos re-tentativas do usuário quando o motivo é visível.

**Método sugerido (complementa a iteração 1):** ensaio de interação com 16–20 participantes, within-subjects por condição de stepper (13 pills vs fases), com contadores automáticos de cliques/tempo por passo (o protocolo do harness já automates as tarefas — pode ser instrumentado com contadores), SUS + NASA-TLX no fim.

## Correção metodológica registrada (para o artigo)

Números de Lighthouse **não são comparáveis entre sessões de medição** nesta máquina: o mesmo build medindo 80 de manhã mediu 69 à tarde (2 rodadas, replicado). Para qualquer alegação de performance no artigo, medir baseline e versão na MESMA sessão e reportar as réplicas. As alegações de Performance da iteração 2 (paridade) e da iteração 1 (queda de 100→80) devem ser reconciliadas: a da iteração 1 misturou sessões de medição — recomenda-se re-medi-la em sessão única antes da submissão.
