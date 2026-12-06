// Catálogo de exemplo (fictício). Quando houver painel de conteúdo, isto passa a vir do banco.
import type { Filme, Serie } from '../types'

export const filmes: Filme[] = [
  {
    "id": "volta",
    "titulo": "O Caminho de Volta",
    "cena": {
      "tipo": "casa",
      "paleta": [
        "#f3a77c",
        "#7a3b52",
        "#2a1a22",
        "#ffd9a0"
      ]
    },
    "minutos": 18,
    "tema": "Perdão",
    "passagem": "Lucas 15:11-32",
    "classificacao": "14+",
    "premium": false,
    "sinopse": "Depois de dez anos sem falar com o pai, Rafael volta à cidade natal para vender a casa da família. Ele encontra a porta aberta e a mesa posta para dois.",
    "falas": [
      "Eu só vim assinar os papéis.",
      "Seu quarto continua do mesmo jeito.",
      "Por que você nunca trocou a fechadura, pai?"
    ],
    "perguntas": [
      "O que impede o filho de aceitar o perdão que já estava à espera?",
      "Com qual dos personagens você se identifica hoje, o pai, o filho ou o irmão?"
    ]
  },
  {
    "id": "emaus",
    "titulo": "Emaús, 18h",
    "cena": {
      "tipo": "estrada",
      "paleta": [
        "#f6c27a",
        "#c2573f",
        "#3b2420",
        "#fff1c4"
      ]
    },
    "minutos": 14,
    "tema": "Esperança",
    "passagem": "Lucas 24:13-35",
    "classificacao": "12+",
    "premium": false,
    "sinopse": "Dois colegas demitidos no mesmo dia dividem a volta para casa a pé. Um desconhecido entra na conversa e o caminho muda de sentido.",
    "falas": [
      "A gente esperava que aquele emprego fosse a saída.",
      "Posso caminhar com vocês?",
      "Fica para o jantar. Já está anoitecendo."
    ],
    "perguntas": [
      "Em que momentos você não reconheceu Deus caminhando ao seu lado?",
      "O que faz o coração \"arder\" na conversa dos personagens?"
    ]
  },
  {
    "id": "mar",
    "titulo": "Mar Aberto",
    "cena": {
      "tipo": "mar",
      "paleta": [
        "#8fb7c9",
        "#2c3d5c",
        "#141c2b",
        "#e9f2ff"
      ]
    },
    "minutos": 12,
    "tema": "Fé e medo",
    "passagem": "Mateus 14:22-33",
    "classificacao": "12+",
    "premium": true,
    "sinopse": "Um pescador endividado sai para o mar no dia em que o banco vai tomar o barco. A tempestade chega antes da resposta.",
    "falas": [
      "Se eu voltar sem peixe, volto sem barco.",
      "Olha para frente, não para as ondas.",
      "Eu afundei quando olhei para o vento."
    ],
    "perguntas": [
      "Quais são as \"ondas\" que tiram seu olhar de Deus?",
      "Pedro afundou, mas foi segurado. O que isso diz sobre falhar na fé?"
    ]
  },
  {
    "id": "poco",
    "titulo": "A Mulher do Poço",
    "cena": {
      "tipo": "poco",
      "paleta": [
        "#f7d08a",
        "#d0764a",
        "#4a2a1f",
        "#fff6d8"
      ]
    },
    "minutos": 16,
    "tema": "Recomeço",
    "passagem": "João 4:1-42",
    "classificacao": "16+",
    "premium": true,
    "sinopse": "Marta vai buscar água ao meio-dia para não cruzar com ninguém da vila. Um estrangeiro pede um copo e sabe da vida dela mais do que deveria.",
    "falas": [
      "Aqui ninguém me pergunta nada. É melhor assim.",
      "Quem bebe desta água volta a ter sede.",
      "Ele me contou tudo o que eu fiz, e ainda assim ficou."
    ],
    "perguntas": [
      "O que a vergonha nos faz evitar?",
      "Como a Marta passa de escondida a testemunha?"
    ]
  },
  {
    "id": "setenta",
    "titulo": "Setenta Vezes Sete",
    "cena": {
      "tipo": "cidade",
      "paleta": [
        "#4b4a7a",
        "#1b1830",
        "#0f0d1a",
        "#ffd27a"
      ]
    },
    "minutos": 20,
    "tema": "Casamento",
    "passagem": "Mateus 18:21-22",
    "classificacao": "16+",
    "premium": true,
    "sinopse": "Depois de 25 anos de casamento, Clara descobre uma mentira antiga de Paulo. Uma noite inteira na cozinha decide o que vem depois.",
    "falas": [
      "Quantas vezes eu tenho que perdoar a mesma coisa?",
      "Eu não sei se consigo. Mas não quero desistir.",
      "Começa de novo comigo amanhã cedo?"
    ],
    "perguntas": [
      "Perdoar é o mesmo que confiar de novo? Converse com o grupo.",
      "Que limites saudáveis cabem dentro do perdão?"
    ]
  },
  {
    "id": "semente",
    "titulo": "Semente",
    "cena": {
      "tipo": "campo",
      "paleta": [
        "#f4c470",
        "#b86a3a",
        "#3a2a16",
        "#fff0c0"
      ]
    },
    "minutos": 11,
    "tema": "Luto",
    "passagem": "João 12:24",
    "classificacao": "12+",
    "premium": false,
    "sinopse": "Viúva há três meses, Dona Ilda decide plantar sozinha a última safra que o marido deixou preparada no sítio.",
    "falas": [
      "Ele sempre dizia que a semente precisa ir para a terra.",
      "Este ano eu planto por nós dois.",
      "Brotou, Zé. Brotou."
    ],
    "perguntas": [
      "Como a fé convive com a dor do luto?",
      "O que, na sua vida, precisou \"morrer\" para dar fruto?"
    ]
  },
  {
    "id": "oliveira",
    "titulo": "Oliveira",
    "cena": {
      "tipo": "arvore",
      "paleta": [
        "#5d7a6a",
        "#22322c",
        "#121a16",
        "#e7f0d6"
      ]
    },
    "minutos": 9,
    "tema": "Oração",
    "passagem": "Mateus 26:36-46",
    "classificacao": "14+",
    "premium": true,
    "sinopse": "Uma médica em plantão de madrugada se esconde no jardim do hospital por cinco minutos. É a oração mais honesta da vida dela.",
    "falas": [
      "Eu não aguento mais uma noite dessas.",
      "Se for possível, tira isso de mim.",
      "Mas seja feita a tua vontade. Eu volto lá para dentro."
    ],
    "perguntas": [
      "Você já orou com essa honestidade?",
      "O que muda quando a oração termina em \"seja feita a tua vontade\"?"
    ]
  },
  {
    "id": "vizinho",
    "titulo": "O Bom Vizinho",
    "cena": {
      "tipo": "estrada",
      "paleta": [
        "#9b8cc4",
        "#3a2d5a",
        "#1a1426",
        "#ffe0a8"
      ]
    },
    "minutos": 13,
    "tema": "Próximo",
    "passagem": "Lucas 10:25-37",
    "classificacao": "12+",
    "premium": false,
    "sinopse": "Um motorista de aplicativo encontra um rival de trabalho caído na estrada. Três carros já passaram direto.",
    "falas": [
      "Não é problema meu.",
      "E se fosse eu caído ali?",
      "Quem é o meu próximo, afinal?"
    ],
    "perguntas": [
      "Quem são as pessoas que você costuma \"passar direto\"?",
      "O que custa parar?"
    ]
  },
  {
    "id": "passos",
    "titulo": "Doze Passos",
    "cena": {
      "tipo": "montanha",
      "paleta": [
        "#f2a48a",
        "#6a3f6e",
        "#24182a",
        "#ffe3c2"
      ]
    },
    "minutos": 17,
    "tema": "Recuperação",
    "passagem": "2 Coríntios 12:9",
    "classificacao": "16+",
    "premium": true,
    "sinopse": "Um ano depois de sair da reabilitação, Daniel sobe a serra para pedir perdão ao irmão. Cada degrau da trilha lembra um passo que ele quase não deu.",
    "falas": [
      "Faz um ano, quatro dias e algumas horas.",
      "Eu não vim pedir nada. Vim devolver.",
      "A tua força se mostra na minha fraqueza."
    ],
    "perguntas": [
      "Como a fraqueza pode se tornar lugar de graça?",
      "Que apoio um grupo de fé pode oferecer a quem está em recuperação?"
    ]
  }
]

export const series: Serie[] = [
  {
    "id": "segunda",
    "titulo": "Segunda Chance",
    "cena": {
      "tipo": "casa",
      "paleta": [
        "#e9a0a0",
        "#3f5a6e",
        "#18222c",
        "#ffe6c8"
      ]
    },
    "classificacao": "14+",
    "tema": "Recomeço",
    "fioBiblico": "2 Coríntios 5:17",
    "agenda": "Novos episódios toda terça e sexta",
    "sinopse": "Marina, enfermeira viúva, aceita o plantão noturno numa casa de recuperação para não ficar sozinha em casa. No refeitório, conhece Téo, ex-dependente químico que virou cozinheiro.",
    "falas": [
      "Aqui ninguém pergunta de onde você veio.",
      "Eu não provo o que cozinho. Medo de gostar demais.",
      "Recomeçar não é esquecer. É continuar."
    ],
    "oracao": "Senhor, tu não desistes de quem caiu. Dá-me coragem para recomeçar hoje e graça para acolher quem está recomeçando perto de mim. Amém.",
    "personagens": [
      {
        "nome": "Marina",
        "bio": "Enfermeira, 41. Viúva há dois anos, trabalha à noite para não encarar a casa vazia."
      },
      {
        "nome": "Téo",
        "bio": "Cozinheiro, 38. Oito anos limpo, nunca prova o que cozinha."
      },
      {
        "nome": "Júlia",
        "bio": "Filha de Marina, 16. Acha que a mãe esconde alguma coisa sobre o pai."
      },
      {
        "nome": "Dona Rute",
        "bio": "Coordenadora da casa. Fala pouco, ora muito."
      }
    ],
    "temporadas": [
      {
        "nome": "Temporada 1",
        "episodios": [
          {
            "titulo": "O refeitório",
            "minutos": 13,
            "passagem": "Lamentações 3:22-23",
            "sinopse": "No primeiro plantão de Marina, Téo serve o jantar com um bilhete que não era para ela.",
            "pergunta": "Que \"manhãs novas\" você tem recusado por medo de recomeçar?"
          },
          {
            "titulo": "Sal e açúcar",
            "minutos": 12,
            "passagem": "Mateus 5:13",
            "sinopse": "Téo prepara a festa de um ano de sobriedade de um interno. Marina descobre por que ele nunca prova a comida.",
            "pergunta": "Como pequenas atitudes dão sabor à vida de quem está perto?"
          },
          {
            "titulo": "Plantão",
            "minutos": 14,
            "passagem": "Salmo 34:18",
            "sinopse": "Uma recaída na madrugada obriga Marina e Téo a trabalharem juntos até o amanhecer.",
            "pergunta": "Quando Deus esteve perto de você no pior momento da noite?"
          },
          {
            "titulo": "A carta",
            "minutos": 11,
            "passagem": "Efésios 4:32",
            "sinopse": "Júlia encontra uma carta antiga do pai e acusa a mãe de ter escondido a verdade.",
            "pergunta": "Existe alguma verdade que você precisa contar para poder perdoar?"
          },
          {
            "titulo": "Domingo",
            "minutos": 12,
            "passagem": "Hebreus 10:24-25",
            "sinopse": "Téo volta a um culto depois de oito anos e senta no último banco, perto da porta.",
            "pergunta": "O que faz alguém se sentir bem-vindo ou estranho numa igreja?"
          },
          {
            "titulo": "Ficha limpa",
            "minutos": 15,
            "passagem": "2 Coríntios 5:17",
            "sinopse": "Um velho conhecido de Téo aparece no portão com uma proposta e uma ameaça.",
            "pergunta": "O passado tem poder sobre quem já foi feito nova criatura?"
          },
          {
            "titulo": "Visita",
            "minutos": 13,
            "estreia": "2026-12-08"
          },
          {
            "titulo": "Fogão a lenha",
            "minutos": 12,
            "estreia": "2026-12-11"
          },
          {
            "titulo": "O que Júlia viu",
            "minutos": 14,
            "estreia": "2026-12-15"
          },
          {
            "titulo": "Recaída",
            "minutos": 13,
            "estreia": "2026-12-18"
          },
          {
            "titulo": "Promessa",
            "minutos": 12,
            "estreia": "2026-12-22"
          },
          {
            "titulo": "Mesa posta",
            "minutos": 15,
            "estreia": "2026-12-25"
          }
        ]
      }
    ]
  },
  {
    "id": "heranca",
    "titulo": "Herança",
    "cena": {
      "tipo": "campo",
      "paleta": [
        "#e8b86a",
        "#5e4a2a",
        "#231a0f",
        "#fff1cc"
      ]
    },
    "classificacao": "12+",
    "tema": "Família",
    "fioBiblico": "Lucas 15:11-32",
    "agenda": "Temporada completa",
    "sinopse": "Três irmãos afastados precisam administrar juntos o sítio deixado pelo pai. Na primeira semana, descobrem uma dívida escondida que vence em noventa dias.",
    "falas": [
      "Ele deixou o sítio para os três. Juntos.",
      "Você foi embora, Carla. Eu fiquei.",
      "O pai orava por nós. Todo dia."
    ],
    "oracao": "Pai, cura o que ficou quebrado na minha família. Ensina-me a perdoar antes que seja tarde e a valorizar a herança que não passa. Amém.",
    "personagens": [
      {
        "nome": "Beto",
        "bio": "Irmão mais velho, 46. Nunca saiu do sítio e nunca foi agradecido por isso."
      },
      {
        "nome": "Carla",
        "bio": "Gerente de banco na capital, 42. Resolve tudo, menos a própria família."
      },
      {
        "nome": "Davi",
        "bio": "O caçula, 33. Músico, voltou para casa sem dinheiro e sem plano."
      },
      {
        "nome": "Seu Antônio",
        "bio": "O pai. Aparece em lembranças e num caderno de orações."
      }
    ],
    "temporadas": [
      {
        "nome": "Temporada 1",
        "episodios": [
          {
            "titulo": "O velório",
            "minutos": 14,
            "passagem": "Gênesis 50:20",
            "sinopse": "Sem se falar há sete anos, os irmãos ouvem uma cláusula do testamento que obriga os três a ficar no sítio.",
            "pergunta": "O que Deus pode transformar em bem numa família ferida?"
          },
          {
            "titulo": "A dívida",
            "minutos": 12,
            "passagem": "Provérbios 22:7",
            "sinopse": "Carla encontra no escritório do pai uma dívida que vence em noventa dias.",
            "pergunta": "Como o dinheiro tem separado ou unido a sua família?"
          },
          {
            "titulo": "Colheita",
            "minutos": 13,
            "passagem": "Gálatas 6:9",
            "sinopse": "Sem dinheiro para contratar ninguém, os irmãos colhem o café com as próprias mãos.",
            "pergunta": "Em que área você está cansado de fazer o bem?"
          },
          {
            "titulo": "O caderno do pai",
            "minutos": 11,
            "passagem": "Deuteronômio 6:6-7",
            "sinopse": "Davi encontra um caderno de orações com o nome de cada filho em cada página.",
            "pergunta": "Que herança espiritual você recebeu ou quer deixar?"
          },
          {
            "titulo": "Irmão mais velho",
            "minutos": 12,
            "passagem": "Lucas 15:28-32",
            "sinopse": "Beto explode quando Davi é elogiado pelos vizinhos. Doze anos de ressentimento saem de uma vez.",
            "pergunta": "Você se parece mais com o irmão que voltou ou com o que ficou?"
          },
          {
            "titulo": "Geada",
            "minutos": 14,
            "passagem": "Habacuque 3:17-18",
            "sinopse": "Uma geada queima metade da lavoura na noite em que os irmãos decidem vender.",
            "pergunta": "É possível se alegrar em Deus quando a figueira não floresce?"
          },
          {
            "titulo": "Leilão",
            "minutos": 13,
            "passagem": "Mateus 6:33",
            "sinopse": "O banco marca o leilão. Carla precisa escolher entre uma promoção na capital e o sítio.",
            "pergunta": "O que você tem buscado primeiro?"
          },
          {
            "titulo": "A verdade sobre o sítio",
            "minutos": 15,
            "passagem": "João 8:32",
            "sinopse": "Um vizinho conta por que o pai fez a dívida, e tudo o que os filhos pensavam muda.",
            "pergunta": "Que verdade sobre seus pais mudaria a forma como você os vê?"
          },
          {
            "titulo": "Mesa comprida",
            "minutos": 12,
            "passagem": "Salmo 133:1",
            "sinopse": "Pela primeira vez desde a infância, os três cozinham juntos para a vila inteira.",
            "pergunta": "O que torna a união de irmãos boa e agradável?"
          },
          {
            "titulo": "Herança",
            "minutos": 15,
            "passagem": "1 Pedro 1:3-4",
            "sinopse": "O dia do leilão chega. A maior herança do pai não estava na escritura.",
            "pergunta": "Qual herança não se perde, não se mancha e não murcha?"
          }
        ]
      }
    ]
  },
  {
    "id": "casa",
    "titulo": "Casa de Oração, Rua 7",
    "cena": {
      "tipo": "cidade",
      "paleta": [
        "#e8836b",
        "#2a2440",
        "#120f1c",
        "#ffd9a8"
      ]
    },
    "classificacao": "12+",
    "tema": "Comunidade",
    "fioBiblico": "Atos 2:42-47",
    "agenda": "Novo episódio toda quinta",
    "sinopse": "Os vizinhos de um prédio em São Paulo se cruzam num grupo de oração improvisado na garagem, às nove da noite.",
    "falas": [
      "Todo dia às nove. Pode descer quem quiser.",
      "Achei que só eu ouvia o choro.",
      "Não precisa saber orar. Só sentar."
    ],
    "oracao": "Senhor, abre meus olhos para quem mora ao meu lado. Faz da minha casa um lugar onde outros encontrem a tua presença. Amém.",
    "personagens": [
      {
        "nome": "Seu Jair",
        "bio": "Porteiro aposentado, 67. Começou a orar na garagem porque não tinha mais com quem conversar."
      },
      {
        "nome": "Bia",
        "bio": "Estudante de enfermagem, 22. Mora sozinha e finge que não sente falta de casa."
      },
      {
        "nome": "Dona Neusa",
        "bio": "Síndica, 58. Desconfia de tudo o que não está no regimento."
      },
      {
        "nome": "Ícaro",
        "bio": "Pai solo e motorista de aplicativo, 35. Sempre atrasado, sempre cansado."
      }
    ],
    "temporadas": [
      {
        "nome": "Temporada 1",
        "episodios": [
          {
            "titulo": "A garagem",
            "minutos": 12,
            "passagem": "Mateus 18:20",
            "sinopse": "Seu Jair ora sozinho entre os carros toda noite. Uma noite, alguém desce a rampa.",
            "pergunta": "Onde é o lugar em que você ora sem plateia?"
          },
          {
            "titulo": "Andar 12",
            "minutos": 11,
            "passagem": "Salmo 68:6",
            "sinopse": "Bia ouve choro pelo duto de ventilação e descobre quem mora no 12.",
            "pergunta": "Quem vive sozinho perto de você?"
          },
          {
            "titulo": "A síndica",
            "minutos": 13,
            "passagem": "Romanos 12:18",
            "sinopse": "Dona Neusa quer proibir \"reuniões religiosas\" no condomínio.",
            "pergunta": "Como viver em paz com quem se opõe à sua fé?"
          },
          {
            "titulo": "Interfone",
            "minutos": 10,
            "passagem": "Isaías 41:10",
            "sinopse": "Ícaro esquece a filha na escola e o grupo se divide para encontrá-la.",
            "pergunta": "O que o medo faz com a nossa capacidade de pedir ajuda?"
          },
          {
            "titulo": "Barulho",
            "minutos": 12,
            "passagem": "Tiago 1:19",
            "sinopse": "Uma briga de vizinhos por causa de uma obra chega ao grupo de oração.",
            "pergunta": "O que mudaria na sua semana se você ouvisse antes de falar?"
          },
          {
            "titulo": "Vela acesa",
            "minutos": 13,
            "passagem": "João 1:5",
            "sinopse": "Falta luz no prédio inteiro e a garagem vira o único lugar iluminado.",
            "pergunta": "Em que escuridão você viu uma pequena luz fazer diferença?"
          },
          {
            "titulo": "Mudança",
            "minutos": 11,
            "passagem": "Rute 1:16",
            "sinopse": "A senhora do 12 vai para um asilo e Bia toma uma decisão.",
            "pergunta": "Quem Deus está pedindo que você não deixe sozinho?"
          },
          {
            "titulo": "Elevador parado",
            "minutos": 12,
            "passagem": "Gálatas 6:2",
            "sinopse": "Seis vizinhos ficam presos no elevador por duas horas.",
            "pergunta": "Que fardo de alguém você pode ajudar a carregar?"
          },
          {
            "titulo": "Festa no salão",
            "minutos": 14,
            "passagem": "Lucas 14:13-14",
            "sinopse": "O grupo organiza uma festa e convida quem nunca é convidado.",
            "pergunta": "Quem ficaria de fora da sua mesa?"
          },
          {
            "titulo": "Rua 7",
            "minutos": 15,
            "passagem": "Atos 2:46-47",
            "sinopse": "Dona Neusa desce a rampa da garagem pela primeira vez.",
            "pergunta": "O que faz uma comunidade crescer de verdade?"
          }
        ]
      },
      {
        "nome": "Temporada 2",
        "episodios": [
          {
            "titulo": "Novo morador",
            "minutos": 13,
            "passagem": "Hebreus 13:2",
            "sinopse": "Um homem com uma mala e sem sobrenome aluga o apartamento do térreo.",
            "pergunta": "Como você recebe quem chega?"
          },
          {
            "titulo": "Aluguel atrasado",
            "minutos": 12,
            "passagem": "Atos 4:32",
            "sinopse": "Ícaro perde o carro e o grupo descobre que oração também tem boleto.",
            "pergunta": "Como a fé vira prática na vida financeira de um grupo?"
          },
          {
            "titulo": "Cadeira vazia",
            "minutos": 12,
            "estreia": "2026-12-10"
          },
          {
            "titulo": "Plantão de Natal",
            "minutos": 14,
            "estreia": "2026-12-17"
          },
          {
            "titulo": "O nome dele",
            "minutos": 13,
            "estreia": "2026-12-24"
          },
          {
            "titulo": "Telhado",
            "minutos": 12,
            "estreia": "2026-12-31"
          },
          {
            "titulo": "Assembleia",
            "minutos": 13,
            "estreia": "2027-01-07"
          },
          {
            "titulo": "Chuva de verão",
            "minutos": 11,
            "estreia": "2027-01-14"
          },
          {
            "titulo": "Bia vai embora",
            "minutos": 14,
            "estreia": "2027-01-21"
          },
          {
            "titulo": "Portas abertas",
            "minutos": 15,
            "estreia": "2027-01-28"
          }
        ]
      }
    ]
  },
  {
    "id": "muros",
    "titulo": "Entre Muros",
    "cena": {
      "tipo": "muro",
      "paleta": [
        "#f0a070",
        "#5a3446",
        "#22161c",
        "#ffe0b0"
      ]
    },
    "classificacao": "14+",
    "tema": "Justiça",
    "fioBiblico": "Neemias",
    "agenda": "Piloto disponível · demais episódios em roteiro",
    "sinopse": "Na Vila Muralha, um centro comunitário em ruínas vira abrigo para quem perdeu tudo. Cada episódio traz um caso novo, e a advogada Helena Duarte guarda um segredo que pode derrubar o homem mais poderoso da cidade.",
    "falas": [
      "Esse muro caiu faz tempo. Ninguém levantou.",
      "A senhora sabe o que aconteceu naquela noite, Dona Cida.",
      "Deus vê. Mesmo quando ninguém mais vê."
    ],
    "oracao": "Deus que me vê, olha para as ruínas que eu escondo. Reconstrói em mim o que a vergonha derrubou. Amém.",
    "personagens": [
      {
        "nome": "Helena Duarte",
        "bio": "Advogada. Guarda o segredo do caso Albuquerque."
      },
      {
        "nome": "Pastor Otávio",
        "bio": "Ex-presidiário que reabriu a Casa Neemias."
      },
      {
        "nome": "Rafael Monteiro",
        "bio": "Investigador. Nunca perdoou o pai que o abandonou."
      },
      {
        "nome": "Lúcia Prado",
        "bio": "Psicóloga. Carrega em silêncio a dor da infertilidade."
      },
      {
        "nome": "Dona Cida",
        "bio": "Cozinheira da Casa. Sabe mais do que diz."
      },
      {
        "nome": "Vítor Albuquerque",
        "bio": "Incorporador. Quer o terreno da Casa a qualquer preço."
      }
    ],
    "temporadas": [
      {
        "nome": "T1 · Ruínas",
        "episodios": [
          {
            "titulo": "O Deus que me vê",
            "minutos": 14,
            "passagem": "Gênesis 16:13",
            "sinopse": "No velório do marido, Sandra descobre que ele tinha uma filha de outro relacionamento. As duas disputam a herança na porta da Casa Neemias.",
            "pergunta": "Em que situação você precisou ouvir que Deus te vê?"
          },
          {
            "titulo": "Episódio 2",
            "status": "roteiro"
          },
          {
            "titulo": "Episódio 3",
            "status": "roteiro"
          },
          {
            "titulo": "Episódio 4",
            "status": "roteiro"
          },
          {
            "titulo": "Episódio 5",
            "status": "roteiro"
          },
          {
            "titulo": "Episódio 6",
            "status": "roteiro"
          },
          {
            "titulo": "Episódio 7",
            "status": "roteiro"
          },
          {
            "titulo": "Episódio 8",
            "status": "roteiro"
          },
          {
            "titulo": "Episódio 9",
            "status": "roteiro"
          },
          {
            "titulo": "Episódio 10",
            "status": "roteiro"
          }
        ]
      },
      {
        "nome": "T2 · Os Muros",
        "episodios": []
      },
      {
        "nome": "T3 · As Portas",
        "episodios": []
      },
      {
        "nome": "T4 · Dedicação",
        "episodios": []
      }
    ]
  }
]

/** Fileiras da tela inicial (ids de filmes). */
export const fileiras: [string, string[]][] = [
  ['Novos esta semana', ['emaus', 'setenta', 'semente', 'passos']],
  ['Parábolas de hoje', ['volta', 'vizinho', 'poco', 'mar']],
  ['Para assistir em grupo', ['setenta', 'passos', 'oliveira', 'volta']],
]
