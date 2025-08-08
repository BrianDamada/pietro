export let QuestionsList = [
  {
    title: "👥 Quantidade de Adultos",
    type: "number",
    min: 0,
    max: 100,
    name: "quantidade_adultos",
  },
  {
    title: "👶 Quantidade de Crianças de 0 a 3 anos",
    type: "number",
    min: 0,
    max: 35,
    name: "criancas_0_3",
  },
  {
    title: "👧 Quantidade de Crianças de 4 a 7 anos",
    type: "number",
    min: 0,
    max: 35,
    name: "criancas_4_7",
  },
  {
    title: "🧒 Quantidade de Crianças de 8 a 12 anos",
    type: "number",
    min: 0,
    max: 35,
    name: "criancas_8_12",
  },
  {
    title: "🎉 Nome do Aniversariante",
    type: "text",
    name: "nome_aniversariante",
  },
  {
    title: "🎉 Idade do Aniversariante",
    type: "number",
    min: 0,
    max: 100,
    name: "idade_aniversariante",
  },
  { title: "🎨 Tema da Decoração", type: "text", name: "tema_decoracao" },
  { title: "📅 Data da Festa", type: "date", name: "data_festa" },
  { title: "🕒 Horário da Festa", type: "time", name: "horario_festa" },
];

export let chosen_menu: {
  [menuName: string]: {
    [categoryName: string]: {
      items: string[];
      max: number;
    };
  };
} = {
  "Pé de Suspiro": {
    "Tipos de Salgados": {
      items: [
        "Kibe",
        "Coxinha de Carne",
        "Coxinha de Frango",
        "Bolinha de Queijo",
        "Chatele",
        "Esfiha de Carne",
        "Trouxinha de Ricota",
        "Enrolado de Salsicha",
        "Enrolado de Brócolis",
        "Enrolado de Calabresa",
        "Enrolado de Presunto e Queijo",
        "Empada de Frango",
        "Empada de Palmito",
        "Bolinho de Bacalhau",
        "Folheado de Abacaxi com Bacon",
      ],
      max: 2,
    },

    "Tipos de Doces": {
      items: [
        "Doce1",
        "Doce2",
        "Doce3",
        "Doce4",
        "Doce5",
        "Doce6",
        "Doce7",
        "Doce8",
        "Doce9",
        "Doce10",
        "Doce11",
        "Doce13",
        "Doce14",
        "Doce15",
        "Doce16",
      ],
      max: 5,
    },
  },

  "Pé de Guloseimas": {
    "Tipos de Salgados": {
      items: [
        "Kibe",
        "Coxinha de Carne",
        "Coxinha de Frango",
        "Bolinha de Queijo",
        "Chatele",
        "Esfiha de Carne",
        "Trouxinha de Ricota",
        "Enrolado de Salsicha",
      ],
      max: 2,
    },

    "Tipos de Doces": {
      items: [
        "Doce1",
        "Doce2",
        "Doce3",
        "Doce4",
        "Doce5",
        "Doce6",
        "Doce7",
        "Doce8",
        "Doce9",
        "Doce10",
        "Doce11",
        "Doce13",
        "Doce14",
        "Doce15",
        "Doce16",
      ],
      max: 5,
    },
  },
};
