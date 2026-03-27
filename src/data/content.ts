export type AcademicInstitution = {
  id: string;
  shortName: string;
  name: string;
  department: string;
  /** URL absoluta, path em /public ou vazio (usa monograma) */
  logo: string;
  testimonial: string;
  author: string;
  role: string;
};

export type ClientBrand = {
  id: string;
  name: string;
  logo: string;
};

export const hazapContent = {
  hero: {
    imageSrc:
      "https://images.unsplash.com/photo-1591799264318-7e6ef8ce2a88?auto=format&fit=crop&w=1920&q=85&fm=webp",
    imageAlt: "Workstation Hazap: performance profissional",
  },

  academicAuthority: {
    trustTitle: "Confiança que vem da prática",
    trustIntro:
      "Já ajudamos instituições de ensino e professores a estruturar laboratórios e ambientes de alta performance.",
    trustBullets: [
      "Laboratórios acadêmicos dimensionados para carga real de software",
      "Projetos educacionais com workstations padronizadas e suportadas",
      "Ensino técnico e criativo com máquinas de uso corporativo, não de vitrine",
    ],
    title: "Confiado por",
    titleAccent: "instituições de excelência",
    subtitle:
      "Quem forma profissionais também confia na Hazap para entregar resultado em laboratório e em sala.",
    institutions: [
      {
        id: "usp",
        shortName: "USP",
        name: "Universidade de São Paulo",
        department: "Faculdade de Arquitetura e Urbanismo",
        logo: "",
        testimonial:
          "As workstations Hazap transformaram nosso laboratório de renderização 3D. Tempo de processamento reduzido em 45%.",
        author: "Prof. Dr. João Silva",
        role: "Coordenador de Pesquisa em Visualização",
      },
      {
        id: "unicamp",
        shortName: "UNICAMP",
        name: "Universidade Estadual de Campinas",
        department: "Instituto de Computação",
        logo: "",
        testimonial:
          "Nossos alunos de Engenharia agora têm ferramentas profissionais para projetos de simulação complexa.",
        author: "Profa. Dra. Maria Santos",
        role: "Professora de Computação Gráfica",
      },
      {
        id: "faap",
        shortName: "FAAP",
        name: "Fundação Armando Álvares Penteado",
        department: "Escola de Design",
        logo: "",
        testimonial:
          "Investimento estratégico em infraestrutura que elevou a qualidade dos trabalhos finais dos alunos.",
        author: "Coordenação de Design",
        role: "Departamento de Tecnologia",
      },
    ] satisfies AcademicInstitution[],
    ctaLine: "Sua instituição também pode se beneficiar de infraestrutura de ponta.",
    ctaLabel: "Fale com nosso time acadêmico",
    ctaMessage:
      "Olá! Represento uma instituição de ensino e quero falar sobre workstations Hazap para laboratórios e salas de aula.",
  },

  clients: {
    title: "Quem confia na",
    titleAccent: "Hazap",
    /** vazio = não renderiza; mantém o bloco só com título + faixa */
    subtitle: "",
    footnote: "",
    brands: [
      { id: "seg-av", name: "Audiovisual & 3D", logo: "" },
      { id: "seg-bim", name: "Arquitetura & BIM", logo: "" },
      { id: "seg-cad", name: "Engenharia & CAD", logo: "" },
      { id: "seg-dev", name: "Dev, dados & IA", logo: "" },
      { id: "seg-edu", name: "Educação & laboratórios", logo: "" },
      { id: "seg-ind", name: "Indústria & projetos", logo: "" },
      { id: "seg-mo", name: "Motion & broadcast", logo: "" },
      { id: "seg-dp", name: "Produto & design", logo: "" },
    ] satisfies ClientBrand[],
  },
} as const;
