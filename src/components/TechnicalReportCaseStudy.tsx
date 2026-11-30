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
  "Uma página por equipamento",
  "Relatório final",
  "Histórico de documentos",
  "Pesquisa por OS, cliente ou equipamento",
  "Geração em PDF",
  "Impressão",
  "Exportação em TXT",
  "Preparação do PDF para envio por e-mail",
  "Personalização dos dados profissionais",
  "Inclusão e posicionamento da logomarca",
  "Marca d’água configurável",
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
  "Texto da marca d’água",
];

const deliveryOptions = [
  {
    title: "PDF",
    description:
      "Gera um documento digital que pode ser arquivado ou entregue ao cliente.",
  },
  {
    title: "Impressão",
    description:
      "Prepara o documento para entrega física ou assinatura presencial.",
  },
  {
    title: "TXT",
    description:
      "Permite salvar uma versão textual das informações do atendimento.",
  },
  {
    title: "E-mail",
    description:
      "Prepara o documento em PDF para continuidade do envio pelo canal escolhido.",
  },
];

const benefits = [
  {
    title: "Profissionalização",
    description:
      "Padroniza a apresentação do diagnóstico e dos procedimentos realizados.",
  },
  {
    title: "Transparência",
    description:
      "O cliente recebe um documento com informações organizadas sobre o serviço.",
  },
  {
    title: "Confiança",
    description:
      "A documentação reforça o cuidado técnico aplicado ao atendimento.",
  },
  {
    title: "Organização",
    description:
      "As Ordens de Serviço podem ser pesquisadas e consultadas posteriormente.",
  },
  {
    title: "Personalização",
    description:
      "O profissional pode alterar dados, logo e marca d’água.",
  },
  {
    title: "Independência",
    description:
      "A ferramenta não exige que o profissional mantenha uma conta de usuário.",
  },
];

const responsibilities = [
  "Identificação da necessidade nos atendimentos autônomos",
  "Definição do produto",
  "Organização do fluxo da Ordem de Serviço",
  "Definição dos dados do cliente",
  "Estruturação do cadastro de equipamentos",
  "Planejamento do documento técnico",
  "Desenvolvimento da interface",
  "Implementação da pré-visualização",
  "Criação do histórico",
  "Implementação da pesquisa",
  "Implementação da geração em PDF",
  "Criação da impressão",
  "Exportação em TXT",
  "Planejamento das opções de envio",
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
  "Módulos JavaScript",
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
  "Permitir exportação individual em JSON",
  "Adicionar proteção opcional ao backup",
  "Criar cadastro reutilizável de clientes",
  "Criar cadastro reutilizável de equipamentos",
  "Adicionar indicadores de atendimento",
  "Implementar controle de status da OS",
  "Adicionar geração de orçamento",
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
            transmitir mais confiança e valorizar o trabalho executado.
          </p>

          <p>
            A proposta foi criar uma ferramenta flexível, que funcionasse
            diretamente no navegador e não prendesse o profissional a uma conta
            de usuário ou identidade visual fixa.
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
              A aplicaç
