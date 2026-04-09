**Problemas reconhecidos inicialmente**:
- O componente não possuía tipagem, o que poderia ocasionar diversos erros a depender da estrutura das *props*.
- O componente não era executável, pois não possuía `package.json` nem *builders* no projeto.
- O componente utilizava `if` e `else`, adicionando acoplamento, aumentando a complexidade assintótica e dificultando futuras alterações.
- O *mock data* não possuía a nova *feature* do tipo "metric".
- O projeto não possuía um repositório Git inicializado.

### Assumptions & priorities

**Ordem de priorização**:
- Inicializar o repositório Git, o `package.json` e o Vite, além de instalar as dependências necessárias para tornar o código executável.
- Implementar um *pattern* de registro para substituir o `if/else`. Dessa forma, é possível adicionar novos tipos sem modificar os antigos, aderindo ao princípio *Open/Closed*.
- Criar as tipagens para cada um dos tipos definidos no JSON, evitando o uso de `any` e permitindo que o TypeScript capture erros em tempo de compilação.
- Criar um tratamento de erros adequado, normalização de campos antigos no JSON e *fallback* para tipos que ainda não foram mapeados. Além disso, implementar um tratamento global para evitar que a aplicação quebre (*crash*) caso ocorra algum erro inesperado.
- Criar a UI com CSS e os componentes específicos que tratam cada tipo (e.g., `CalloutSection.tsx`, `HighlightSection.tsx`, etc.), alterando o `ResultView.tsx` para utilizar o novo padrão do projeto.
- Adicionar o tipo "metric" no *mock data*, criar o componente para renderizá-lo corretamente e incluir seu mapeamento no registro (*registry*).

**Com mais tempo**:
- Escreveria testes unitários (usando Jest/Vitest) para cada um dos componentes, garantindo a eficiência e a assertividade na renderização de diferentes dados mockados.
- Integraria o Zod para validação dos dados JSON, facilitando o *debugging* e aumentando a confiabilidade do componente.
- Importaria os componentes dinamicamente para melhorar a performance, garantindo que apenas os componentes referenciados nos tipos fossem carregados pelo navegador.
- Implementaria observabilidade de erros com o Sentry. Assim, quando um tipo não mapeado fosse identificado, o erro seria enviado com todos os dados contextuais, auxiliando o *debugging* em produção.

**Explicitamente fora do escopo**:
- Escolhi não implementar sanitização de conteúdo porque o React já realiza a interpolação de *strings* (ex: `{content}`) de forma segura automaticamente. Tudo dentro da renderização é tratado como texto, logo, tentar tratar isso novamente seria irrelevante. A única exceção seria se estivéssemos utilizando a propriedade `dangerouslySetInnerHTML` (como no caso de blogs, por exemplo), situação em que o uso de uma biblioteca como o DOMPurify para sanitização seria obrigatório.

#### Reflective questions (answer all)

- **What did you change and why?**
> Implementei o componente `ResultView` do zero novamente, eliminando a lógica condicional aninhada. Ele se transformou em um roteador que apenas itera sobre as seções e delega a renderização delas para os componentes específicos. Além disso, defini tipagens sólidas e criei uma UI para facilitar a visualização do resultado.

- **What would you improve next?**
> Validação de *schema* em *runtime*, criação de testes e *lazy import* de componentes.

- **How would you scale this if the number of section types grew ~10×?**
> Para cada novo tipo, bastaria criar um novo componente para renderizá-lo e adicioná-lo ao registro (*registry*). A lógica dos demais componentes não precisaria ser alterada. Vale ressaltar que, ao escalar essa arquitetura, seria recomendável implementar testes e o carregamento assíncrono dos componentes, caso contrário, a performance poderia ser prejudicada.

- **How did you handle unknown/invalid data and ambiguous payloads (e.g. legacy keys, mixed list items)?**
> Normalizei os dados com funções utilitárias e criei um componente `UnknownSection` para lidar com tipos não mapeados. Para chaves legadas, fiz o mapeamento diretamente no componente, verificando ambas as chaves antes de renderizar o texto. Para listas mistas, utilizei um *type guard* do TypeScript (`isStructuredItem(item)`) no `ListSection.tsx`, de modo que, caso os itens sejam *strings*, o componente não tenha problemas ao renderizar. Adicionei um *fallback* para a ausência de conteúdo e, caso um *array* de itens seja vazio ou nulo, retorno uma mensagem amigável ao usuário.

- **How would you test this (what cases, what layers—unit vs integration, etc.)?**
> Executaria testes unitários em cada componente que renderiza os tipos, passando as propriedades necessárias, e também nas funções utilitárias (como `normalizeSection` e `generateKey`) para garantir a consistência diante de diferentes dados mockados. Além disso, realizaria testes de integração no componente `App` principal, garantindo que o tratamento de erro global funcione adequadamente e que a aplicação seja renderizada corretamente como um todo.

- **Which decision would you revisit first if this went to production tomorrow, and why?**
> Eu revisaria o tratamento para quando não há um tipo mapeado (que hoje é responsabilidade do componente `UnknownSection`). Melhoraria essa parte para torná-la mais amigável ao usuário, evitando a impressão de que o site está quebrado.

- **Did you use AI tools? If yes, how?**
> Sim, utilizei o Antigravity. Usei a ferramenta para gerar código enquanto eu atuava como revisor. Pedi à IA que criasse um plano em que eu pudesse executar cada parte individualmente, aceitando ou não as mudanças durante todo o processo. Quando algo não saía como esperado, eu pedia que fosse refeito de outra maneira, até que estivesse correto e de acordo com as especificações estabelecidas. Também pedi que gerasse a UI para proporcionar uma boa visualização para quem for testar o sistema. Por fim, pedi explicitamente que a IA não escrevesse o `SUBMISSION.md`, para que eu mesmo pudesse explicar as decisões arquiteturais tomadas e responder às perguntas do teste.