import CodeBlock from './CodeBlock'

export default function SecondBrainLlmWikiArticle() {
  const folderTree = `Brain/
├── perfil/          # Fatos sobre você: formação, stack, conquistas, metas e entrevistas
├── raw/             # Caixa de entrada imutável (dado bruto exatamente como chegou)
├── wiki/
│   ├── estudos/     # Notas reais de estudo com fonte citada
│   ├── experimentos/# Testes práticos com data, o que foi testado e veredito curto
│   ├── referencias/ # Padrões próprios, setup, templates e observações de UX/produto
│   └── rascunhos/   # Ideias de artigos e posts com checkpoint para retomar depois
├── Excalidraw/      # Diagramas visuais
├── REGRAS.md        # Contrato de operação do agente
├── index.md         # Mapa geral do cofre (primeira leitura de toda consulta)
└── log.md           # Registro cronológico de ingestões e limpezas`

  return (
    <div className="artigo-page-content">
      <p className="artigo-lead">
        Um Second Brain é só uma forma de tirar da cabeça aquilo que antes ficaria preso na sua memória. Um bloco de notas físico em cima da mesa ou o aplicativo de notas do iPhone já cumpre esse papel. O nome parece mais técnico do que a ideia realmente é.
      </p>

      <p>
        O meu problema nunca foi falta de lugar para anotar. Eu tinha anotações de estudo e reflexões no Notion, dezenas de projetos no GitHub, diagramas no Obsidian e contexto espalhado em conversas com diferentes agentes de IA. O atrito aparecia na hora de usar isso de verdade: preparar uma entrevista, lembrar o que testei num projeto meses atrás ou retomar uma ideia que larguei pela metade. Eu quase nunca abria pasta por pasta para ler tudo de novo.
      </p>

      <p>
        Foi aí que resolvi montar o meu Second Brain seguindo a arquitetura de <strong>LLM Wiki</strong>, popularizada pelo Andrej Karpathy.
      </p>

      <h2>LLM Wiki: uma arquitetura para operar o Second Brain</h2>

      <p>
        LLM Wiki é uma arquitetura, ou seja, um jeito específico de organizar e manter um Second Brain trabalhando junto com um agente de IA. A divisão de trabalho é simples: eu capturo informações, faço perguntas e tomo decisões; o agente organiza, sintetiza, conecta as notas e mantém o cofre limpo.
      </p>

      <p>
        Na prática, o cofre inteiro roda em cima de arquivos Markdown locais (que eu ainda posso abrir no Obsidian quando quero revisar ou desenhar diagramas) e fica versionado em um repositório privado no GitHub.
      </p>

      <CodeBlock language="Text" code={folderTree} />

      <p>
        Cada pasta tem um papel bem definido. Em <code>perfil/</code> ficam coisas factuais sobre mim: curso que faço, com o que trabalho, conquistas no meu Brag Document, o que gosto, o que não gosto e onde quero chegar na carreira. Esse arquivo sozinho já muda completamente a qualidade das respostas do agente, porque ele deixa de responder para um usuário genérico.
      </p>

      <p>
        Em <code>raw/</code> entra o dado bruto, exatamente como eu escrevi ou capturei, sem editar o original. E em <code>wiki/</code> mora o conhecimento já digerido e conectado por wikilinks, com o <code>index.md</code> servindo de mapa para o agente encontrar o que precisa em segundos e o <code>log.md</code> guardando o histórico do que mudou.
      </p>

      <h2>O modelo mental: o que entra e o que fica fora</h2>

      <p>
        Na minha primeira auditoria do cofre, encontrei notas vazias de duas linhas, rascunhos duplicados e listas genéricas que eu nunca tinha voltado a abrir. Para um Second Brain ser útil de verdade, você precisa de um <strong>modelo mental</strong> claro do que vale guardar e do que deve ficar fora.
      </p>

      <p>O que entra no cofre:</p>
      <ul className="artigo-lista">
        <li>O que você realmente sabe na prática</li>
        <li>Experiências pessoais e reflexões suas</li>
        <li>Decisões técnicas que você tomou em projetos</li>
        <li>Erros que aconteceram no caminho e como você superou cada um</li>
      </ul>

      <p>O que fica fora (qualquer coisa que você acha em 10 segundos no Google):</p>
      <ul className="artigo-lista">
        <li>Sintaxe básica de linguagem</li>
        <li>Trecho copiado de documentação oficial</li>
        <li>Resumo genérico de tutorial ou lista de conceitos que você ainda nem usou</li>
      </ul>

      <p>
        Quando apliquei esse filtro, o cofre encolheu em número de arquivos e cresceu em utilidade. Em vez de tentar construir uma enciclopédia da internet, juntei o que já existia na minha rotina real: minhas notas próprias do Notion, os projetos concretos do GitHub (como o VagaUm, o TalkAI, o Album26 e o sistema da Transportadora JFH) e até resumos técnicos puxados direto de outros agentes que já trabalham comigo.
      </p>

      <h2>Como eu consulto no dia a dia</h2>

      <p>
        Olhar nota por nota no Obsidian raramente é o melhor caminho. Hoje eu uso o cofre em dois modos:
      </p>

      <ol className="artigo-lista">
        <li>
          <strong>Para consultar e cruzar ideias:</strong> pergunto direto para o agente em linguagem natural. Ele lê o <code>index.md</code>, abre apenas as notas relevantes e devolve a síntese citando os arquivos do cofre. Serve tanto para montar uma resposta em formato STAR para uma entrevista quanto para revisar o veredito de modelos locais que testei.
        </li>
        <li>
          <strong>Para estruturar pensamentos sem perder o fio:</strong> quando começo a pensar em um artigo ou post (como este aqui) e preciso parar no meio, salvo tudo em <code>wiki/rascunhos/</code> com um checkpoint de onde parei. Dias depois, basta pedir para retomar aquele rascunho e continuar exatamente do ponto em que larguei.
        </li>
      </ol>

      <p>
        O Obsidian continua útil para abrir um diagrama no Excalidraw ou usar o <code>Ctrl + O</code> para editar uma nota pontual, mas o trabalho pesado de busca, síntese e organização sai da minha mão.
      </p>

      <h2>O efeito bola de neve</h2>

      <blockquote className="artigo-blockquote">
        <div className="blockquote-icon">
          <span className="material-symbols-outlined" aria-hidden="true">lightbulb</span>
        </div>
        <p>
          Quanto mais tempo passa e mais contexto real você coloca lá dentro, melhores ficam as conexões e as respostas do agente. E quanto melhor o sistema fica, mais fácil fica continuar melhorando o próprio sistema.
        </p>
      </blockquote>

      <p>
        Projetos concluídos, erros resolvidos, aprendizados de entrevistas e decisões de arquitetura vão se acumulando no mesmo lugar. É um efeito bola de neve que começa pequeno, com meia dúzia de arquivos Markdown, e vira uma memória viva do seu trabalho.
      </p>
    </div>
  )
}
