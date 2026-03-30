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
  /** Site da empresa (pílulas do marquee abrem em nova aba) */
  href?: string;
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
    title: "Faculdades e instituições",
    titleAccent: "parcerias e referências",
    subtitle:
      "Fundações de fomento, universidades e órgãos institucionais — mesma lista em destaque na landing.",
    institutions: [
      {
        id: "cnpq",
        shortName: "CNPQ",
        name: "Conselho Nacional de Desenvolvimento Científico e Tecnológico",
        department: "Órgão federal · Pesquisa",
        logo: "",
        testimonial: "",
        author: "",
        role: "",
      },
      {
        id: "fapes",
        shortName: "FAPES",
        name: "Fundação de Amparo à Pesquisa do Espírito Santo",
        department: "Fomento · Espírito Santo",
        logo: "",
        testimonial: "",
        author: "",
        role: "",
      },
      {
        id: "fapesp",
        shortName: "FAPESP",
        name: "Fundação de Amparo à Pesquisa do Estado de São Paulo",
        department: "Fomento · São Paulo",
        logo: "",
        testimonial: "",
        author: "",
        role: "",
      },
      {
        id: "funcamp",
        shortName: "FUNCAMP",
        name: "Fundação Universitária de Desenvolvimento da Unicamp",
        department: "Apoio institucional · UNICAMP",
        logo: "",
        testimonial: "",
        author: "",
        role: "",
      },
      {
        id: "fepaf",
        shortName: "FEPAF",
        name: "Fundação de Estudos e Pesquisas Agrícolas e Florestais",
        department: "Pesquisa agrícola e florestal · SP",
        logo: "",
        testimonial: "",
        author: "",
        role: "",
      },
      {
        id: "ufes",
        shortName: "UFES",
        name: "Universidade Federal do Espírito Santo",
        department: "Universidade federal",
        logo: "",
        testimonial: "",
        author: "",
        role: "",
      },
      {
        id: "unesp",
        shortName: "UNESP",
        name: "Universidade Estadual Paulista",
        department: "Universidade estadual · SP",
        logo: "",
        testimonial: "",
        author: "",
        role: "",
      },
      {
        id: "unicamp",
        shortName: "UNICAMP",
        name: "Universidade Estadual de Campinas",
        department: "Universidade estadual · SP",
        logo: "",
        testimonial: "",
        author: "",
        role: "",
      },
      {
        id: "ufmg",
        shortName: "UFMG",
        name: "Universidade Federal de Minas Gerais",
        department: "Universidade federal · MG",
        logo: "",
        testimonial: "",
        author: "",
        role: "",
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
      {
        id: "exclusiva-turismo",
        name: "Exclusiva Turismo",
        logo: "/logos/clients/exclusiva-turismo.png",
        href: "https://www.exclusivaturismo.com.br/",
      },
      {
        id: "rotex",
        name: "Rotex",
        logo: "/logos/clients/rotex.png",
        href: "https://rotexmaquinas.com.br/",
      },
      {
        id: "panobianco",
        name: "Panobianco",
        logo: "/logos/clients/panobianco.png",
        href: "https://www.panobiancoacademia.com.br/",
      },
      {
        id: "mobiis",
        name: "Mobiis",
        logo: "/logos/clients/mobiis.png",
        href: "https://www.mobiis.com.br/",
      },
      {
        id: "growth",
        name: "Growth Suplementos",
        logo: "/logos/clients/growth.png",
        href: "https://www.gsuplementos.com.br/",
      },
      {
        id: "ancora-group",
        name: "Âncora Group",
        logo: "/logos/clients/ancora-group.png",
        href: "https://ancoragroup.com.br/",
      },
      {
        id: "escaladaecom",
        name: "Escaladaecom",
        logo: "/logos/clients/escaladaecom.png",
        href: "https://www.escaladaecom.com.br/",
      },
    ] satisfies ClientBrand[],
  },
} as const;
