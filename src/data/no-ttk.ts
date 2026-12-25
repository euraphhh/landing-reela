/** NO TTK: tudo que muda na seção de lançamento da home. */
export const NO_TTK = {
  /** 10/01/2027, 00h de Brasília. na hora a seção troca o lembrete pelos links */
  sai: "2027-01-10T00:00:00-03:00",
  /** pré-save da Symphonic. depois do lançamento o mesmo endereço leva às plataformas */
  link: "https://symphonic.fm/no-ttk",
  /** opcional: links diretos no dia. sem nenhum, a seção usa o link da Symphonic */
  links: [
    { nome: "spotify", href: "" },
    { nome: "apple music", href: "" },
    { nome: "youtube", href: "" },
    { nome: "deezer", href: "" },
  ],
};

/** lista de e-mail (Supabase, projeto "reela"). chave pública: só dá para inscrever, não para ler */
export const LISTA = {
  url: "https://nyzwkxezczikoyebruma.supabase.co/rest/v1/rpc/inscrever",
  chave: "sb_publishable_BfwLrQ_dTPD7I_KnafzlIQ_Izyq7vHT",
};
