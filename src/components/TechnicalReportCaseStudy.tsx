cat > src/components/TechnicalReportCaseStudy.tsx <<'EOF'
const serviceFlow = [
  "Configurar os dados profissionais",
  "Criar uma nova Ordem de Serviço",
  "Cadastrar o cliente",
  "Adicionar os equipamentos",
  "Registrar as informações técnicas",
  "Revisar a pré-visualização",
  "Gerar o PDF ou imprimir",
];

const mainFeatures = [
  "Criação de Ordens de Serviço",
  "Numeração, data e hora do atendimento",
  "Cadastro de clientes",
  "Inclusão de até cinco equipamentos por OS",
  "Pré-visualização do documento",
  "Uma página por equipamento e relatório final",
  "Histórico de documentos",
  "Pesquisa por OS, cliente ou equipamento",
  "Geração em PDF",
  "Impressão",
  "Exportação em TXT",
  "Preparação do PDF para envio por e-mail",
  "Personalização dos dados profissionais",
  "Inclusão e posicionamento da logomarca",
  "Marca d'água configurável",
  "Exportação e importação de backup",
];

const configurationItems = [
  "Nome da empresa ou do profissional",
  "CPF ou CNPJ",
  "Telefone",
  "E-mail",
  "Endereço",
  "Logomarca",
  "Posição da logomarca",
  "Texto da marca d'água",
];

const responsibilities = [
  "Identificação da necessidade nos atendimentos autônomos",
  "Definição do produto",
  "Organização do fluxo da Ordem de Serviço",
  "Estruturação dos dados do cliente e dos equipamentos",
  "Desenvolvimento da interface",
  "Implementação da pré-visualização",
  "Criação do histórico e da pesquisa",
  "Implementação da geração em PDF",
  "Criação da impressão e da exportação em TXT",
  "Personalização da identidade profissional",
  "Estratégia de backup e restauração",
  "Testes funcionais",
  "Revisão do documento gerado",
  "Publicação da aplicação",
];

const technologies = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "html2canvas",
  "jsPDF",
  "JSON",
  "Armazenamento local",
  "Vercel",
];

const limitations = [
  "Não substitui nota fiscal",
  "Não substitui contrato ou orçamento quando forem necessários",
  "Não utiliza assinatura digital certificada",
  "Os dados locais podem ser perdidos se o navegador for limpo",
  "O profissional precisa manter backups atualizados",
  "Não há sincronização automática entre dispositivos",
  "O envio final depende do aplicativo ou canal escolhido",
  "O documento precisa ser revisado antes da entrega",
];

const nextSteps = [
  "Adicionar assinatura desenhada na tela",
  "Criar termo de autorização do cliente",
  "Adicionar campos por tipo de serviço",
  "Criar modelos diferentes de laudo",
  "Criar cadastro reutilizável de clientes e equipamentos",
  "Adicionar controle de status da OS",
  "Registrar peças utilizadas",
  "Criar testes automatizados",
  "Melhorar a acessibilidade",
  "Ampliar o funcionamento offline",
];

function FeatureList({ items }: { items: string[] }) {
  return (
    <ul className="feature-list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function TechnicalReportCaseStudy() {
  return (
    <>
      <section className="section">
        <div className="container narrow">
          <p className="eyebrow">Gerador de Laudos Técnicos</p>

          <h2>
            Ordens de Serviço e documentação profissional sem cadastro
            obrigatório
          </h2>

          <p className="case-lead">
            Uma aplicação configurável para registrar atendimentos, cadastrar
            clientes e equipamentos e gerar laudos técnicos em PDF.
          </p>

          <p>
            O projeto surgiu a partir da minha experiência com serviços
            autônomos de suporte e manutenção de computadores. Percebi que um
            documento próprio poderia tornar a entrega mais organizada,
            transmitir confiança e valorizar o trabalho executado.
          </p>

          <p>
            A proposta foi criar uma ferramenta flexível, executada diretamente
            no navegador e sem obrigar o profissional a manter uma conta de
            usuário.
          </p>

          <blockquote className="case-highlight">
            Um atendimento técnico ganha mais clareza quando o serviço
            realizado também é documentado.
          </blockquote>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container case-grid">
          <article>
            <p className="eyebrow">Problema</p>
            <h2>Atendimentos técnicos precisam de registros claros</h2>

            <p>
              Explicações verbais, mensagens e anotações informais nem sempre
              demonstram todo o diagnóstico e os procedimentos executados.
            </p>

            <p>
              Criar documentos manualmente também pode gerar diferenças entre
              os atendimentos e dificultar a consulta do histórico.
            </p>
          </article>

          <article>
            <p className="eyebrow">Solução</p>
            <h2>Uma OS configurável gerada diretamente no navegador</h2>

            <p>
              A aplicação reúne dados do profissional, cliente, equipamentos e
              atendimento em um documento que pode ser revisado, salvo,
              impresso ou exportado.
            </p>

            <p>
              A identidade visual pode ser adaptada com dados profissionais,
              logomarca e marca d'água.
            </p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Fluxo de utilização</p>
            <h2>Do recebimento do equipamento à entrega do documento</h2>
          </div>

          <ol className="case-flow">
            {serviceFlow.map((step, index) => (
              <li key={step}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{step}</strong>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Principais funcionalidades</p>
            <h2>Recursos para documentar e acompanhar os atendimentos</h2>
          </div>

          <div className="case-panel">
            <FeatureList items={mainFeatures} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container case-grid">
          <article>
            <p className="eyebrow">Personalização</p>
            <h2>Identidade adaptada ao profissional</h2>

            <p>
              A ferramenta pode ser configurada sem depender de um perfil
              permanente em uma plataforma.
            </p>

            <FeatureList items={configurationItems} />
          </article>

          <article>
            <p className="eyebrow">Múltiplos equipamentos</p>
            <h2>Até cinco equipamentos em uma mesma OS</h2>

            <p>
              Uma Ordem de Serviço pode reunir diferentes equipamentos do
              mesmo atendimento, mantendo o registro do cliente e a organização
              dos documentos.
            </p>

            <p>
              A pré-visualização organiza uma página para cada equipamento e
              inclui um relatório final.
            </p>
          </article>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container case-grid">
          <article>
            <p className="eyebrow">Histórico e pesquisa</p>
            <h2>Consulta das Ordens de Serviço salvas</h2>

            <p>
              O histórico permite localizar documentos pelo número da OS,
              cliente ou equipamento.
            </p>

            <p className="callout">
              Como os registros são locais, a criação periódica de backups é
              importante para evitar a perda dos dados.
            </p>
          </article>

          <article>
            <p className="eyebrow">Backup</p>
            <h2>Exportação e restauração dos registros</h2>

            <p>
              As informações podem ser exportadas em um arquivo de backup e
              posteriormente importadas para restauração.
            </p>

            <p>
              O recurso oferece uma forma simples de preservar o histórico sem
              exigir conta ou servidor.
            </p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="container case-grid">
          <article>
            <p className="eyebrow">Meu papel</p>
            <h2>Da necessidade profissional à aplicação publicada</h2>

            <FeatureList items={responsibilities} />
          </article>

          <article>
            <p className="eyebrow">Uso da IA</p>
            <h2>Desenvolvimento assistido com validação humana</h2>

            <p>
              A inteligência artificial foi utilizada como apoio na
              estruturação inicial, investigação de problemas e implementação
              de funcionalidades.
            </p>

            <p className="callout">
              A definição do produto, o fluxo da OS, os testes, a revisão dos
              documentos e a validação da experiência permaneceram sob
              responsabilidade humana.
            </p>
          </article>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container case-grid">
          <article>
            <p className="eyebrow">Tecnologias</p>
            <h2>Tecnologias utilizadas</h2>

            <ul className="tech-list case-tech-list">
              {technologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
          </article>

          <article>
            <p className="eyebrow">Status</p>
            <h2>Aplicação funcional e disponível</h2>

            <p>
              A ferramenta permite criar Ordens de Serviço, incluir
              equipamentos, revisar o documento, gerar PDF, imprimir e manter
              histórico local.
            </p>

            <span className="project-status-badge status-available">
              Disponível para utilização
            </span>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="container case-grid">
          <article>
            <p className="eyebrow">Limitações atuais</p>
            <h2>Transparência sobre o escopo</h2>

            <FeatureList items={limitations} />
          </article>

          <article>
            <p className="eyebrow">Próximas melhorias</p>
            <h2>Evolução da gestão dos atendimentos</h2>

            <FeatureList items={nextSteps} />
          </article>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container narrow result-section">
          <p className="eyebrow">Resultado</p>

          <h2>Atendimentos técnicos convertidos em documentos profissionais</h2>

          <p className="case-lead">
            A aplicação transforma as informações do serviço em uma Ordem de
            Serviço organizada, configurável e pronta para entrega.
          </p>

          <div
            className="learning-sequence"
            aria-label="Fluxo do Gerador de Laudos Técnicos"
          >
            <span>Atendimento</span>
            <span aria-hidden="true">→</span>
            <span>OS</span>
            <span aria-hidden="true">→</span>
            <span>Diagnóstico</span>
            <span aria-hidden="true">→</span>
            <span>Revisão</span>
            <span aria-hidden="true">→</span>
            <span>Documento</span>
            <span aria-hidden="true">→</span>
            <span>Entrega</span>
          </div>

          <blockquote className="final-quote">
            “Documentar o serviço realizado também faz parte de uma entrega
            profissional.”
          </blockquote>
        </div>
      </section>
    </>
  );
}
EOF
