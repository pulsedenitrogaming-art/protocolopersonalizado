/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FAQItem, DayProtocol } from '../types';

export const module1Data = {
  title: "Módulo 1: Boas-vindas ao PatasExpert",
  subtitle: "Sua jornada rumo a uma casa sem odores e um cão muito mais feliz começa aqui!",
  intro: "Seja muito bem-vindo ao PatasExpert! Este não é apenas um guia, mas sim um método passo a passo validado por especialistas em comportamento canino. Se você está cansado de limpar xixi pela casa inteira, de acordar de madrugada pisando no molhado ou de sentir aquele cheiro desagradável ao abrir a porta da sala, você está no lugar certo.",
  sections: [
    {
      title: "1. Como o Protocolo de 12 Dias Funciona?",
      content: "O método baseia-se em conceitos científicos de psicologia do aprendizado canino: condicionamento operante por meio de reforço positivo. Os cães buscam repetir comportamentos que geram consequências boas (como ganhar um petisco de alto valor, carinho sincero e festa) e tentam evitar ou descontinuar comportamentos que não trazem benefícios. Em vez de punir o erro – o que gera medo, ansiedade e faz o cão urinar escondido de você –, nós vamos focar em facilitar o acerto e recompensá-lo de forma extraordinária. Em 12 dias, estabelecemos e consolidamos um novo circuito de hábitos no cérebro do seu animal."
    },
    {
      title: "2. O Que Esperar de Cada Etapa",
      content: "Nos dias 1 a 3, o foco é na contenção, redirecionamento e mapeamento dos hábitos. Do dia 4 ao 7, começamos a expandir a autonomia sob supervisão estrita e leitura corporal dos sinais. Dos dias 8 a 12, consolidamos a independência para que o cão tome a iniciativa de ir ao local correto sozinho, reduzindo a frequência de petiscos e transformando o acerto em um hábito automático."
    },
    {
      title: "3. Dedicação Diária Prática",
      content: "Você só precisa dedicar de 5 a 10 minutos por dia distribuídos na rotina diária. A maior parte do trabalho consiste em ajustar a sua atenção nos momentos de pico do cão (logo após comer, acordar ou brincar) e estar com a recompensa certa no segundo exato do acerto."
    },
    {
      title: "4. Indicadores de Evolução",
      content: "Você medirá o progresso através de uma proporção simples: número de acertos versus número de erros diários. Usando nosso Calendário de Evolução interativo (disponível no Bônus 2), você verá a taxa de acertos subir semana a semana. Uma evolução realista mostra pequenos deslizes nos primeiros dias, seguidos de estabilidade e total autonomia a partir do décimo dia."
    },
    {
      title: "5. Erros Críticos que Destroem o Treinamento",
      content: "Esfregar o focinho do cachorro no xixi (um erro gravíssimo que ensina o cão que você é perigoso, levando-o a comer as fezes para ocultá-las ou urinar escondido sob camas e cortinas), bater com jornal no chão, dar bronca tardia (horas após o ocorrido, o cão associa a bronca com a sua presença atual, não com o ato de horas atrás), usar produtos de limpeza com amônia (que imitam o odor da urina e estimulam novas marcações) e deixar tapetes espalhados sobrecarpetes sem limites físicos definidos."
    }
  ],
  checklist: [
    "Ler as diretrizes de preparação e entender as regras de reforço positivo.",
    "Providenciar petiscos de altíssimo valor (recompensas premium).",
    "Instalar o aplicativo em local de fácil acesso para atualizar a evolução diária.",
    "Prometer a si mesmo nunca gritar ou agredir o cão caso ocorra um acidente."
  ],
  summary: "O sucesso depende da constância e da paciência. O cão não erra por vingança, mas sim por falta de clareza na comunicação humana. Com o PatasExpert, daremos essa clareza a ele de forma prazerosa!"
};

export const module2Data = {
  title: "Módulo 2: Entendendo Por Que Seu Cão Erra",
  subtitle: "Decodifique a mente canina para corrigir o comportamento na raiz",
  intro: "Antes de ensinar o lugar correto, é fundamental descobrir por que o cachorro está errando. Os cães agem baseados em instintos antigos de sobrevivência, higiene corporal e demarcação territorial. Entender esses fatores vai poupar dias de frustração.",
  sections: [
    {
      title: "1. O Instinto de Higiene dos Filhotes",
      content: "Por instinto, nenhuma espécie dorme ou se alimenta onde evacua. No entanto, filhotes têm bexigas minúsculas e músculos esfíncteres imaturos (incapazes de segurar as necessidades por mais de 1 ou 2 horas). Eles sentem a necessidade repentina e aliviam-se na primeira superfície absorvente que encontram – o que frequentemente inclui tapetes de sala, edredons ou tapetes higiênicos mal posicionados."
    },
    {
      title: "2. Como os Cães Escolhem o Local",
      content: "Cães preferem superfícies macias e superabsorventes para evitar que a urina espirre em suas patas. É por isso que tapetes de tecido e gramados são os alvos favoritos. Para mudar isso, precisamos fazer com que o tapete higiênico seja a superfície mais atraente, macia e estável disponível na casa, enquanto dificultamos o acesso temporariamente às texturas erradas."
    },
    {
      title: "3. O Poder Olfativo: O cheiro é a bússola",
      content: "O olfato do cão é cerca de 40 vezes mais potente do que o humano. Locais onde já houve acidentes guardam micro-resíduos de ureia e feromônios, mesmo que nós passemos desinfetantes fortes. O cheiro antigo funciona como um convite luminoso dizendo 'Xixi Aqui!'. A eliminação correta desse odor é 50% do segredo deste protocolo."
    },
    {
      title: "4. Hábitos Criados Sem Perceber",
      content: "Sem querer, muitos tutores incentivam o erro. Por exemplo: quando o filhote faz xixi no chão de azulejo, o tutor grita e corre até ele. O cachorro interpreta aquela agitação e contato visual (mesmo barulhento) como uma forma de atenção conquistada. Outro hábito errado é limpar o xixi com o cão olhando, transformando o rodo ou pano em brinquedo e estimulando o ato naquele exato ponto."
    },
    {
      title: "5. Falta de Treino vs. Problemas Clínicos",
      content: "Incontinência, infecções urinárias (cistites), diabetes e problemas renais fazem o cão beber água excessivamente e urinar fora de hora, impossibilitando fisicamente o controle térmico da bexiga. Se seu cão é treinado e passa a errar compulsivamente, ou urina várias gotinhas demonstrando desconforto, uma consulta veterinária é mandatória antes de prosseguir com o adestramento."
    }
  ],
  checklist: [
    "Identificar se a frequência de xixis do cão é condizente com a idade.",
    "Mapear todos os pontos da casa onde já houve acidentes para desinfecção pesada.",
    "Observar se o pet apresenta sinais de dor (choro, lamber a genitália) ao urinar.",
    "Suspender立即 broncas verbais ou demonstrações de impaciência."
  ],
  summary: "O cão escolhe onde urinar por conveniência de textura, cheiro residual e rotina. Ao controlarmos essas três variáveis, o treinamento flui quase de forma natural."
};

export const module3Data = {
  title: "Módulo 3: Preparação do Ambiente",
  subtitle: "Crie a 'Área Vip das Necessidades' e elimine as armadilhas invisíveis",
  intro: "A forma como você organiza a casa determina o sucesso do protocolo. Se o banheiro do cão ficar ao lado da comida ou numa área barulhenta, ele nunca o usará. Veja como preparar a infraestrutura ideal.",
  sections: [
    {
      title: "1. Regra de Ouro: Distanciamento Higiênico",
      content: "O local das necessidades (Banheiro) deve ficar o mais longe possível do local de dormir (Cama) e do local de comer (Potes de Água e Ração). Em apartamentos, uma distância mínima recomendada é de 3 metros, ou em cômodos separados. Jamais coloque o tapete ao lado do comedouro."
    },
    {
      title: "2. Escolhendo o Local Correto",
      content: "Escolha um local de fácil acesso para o cão, porém com fluxo de pessoas reduzido para dar privacidade (como lavanderia, área de serviço ou um canto discreto do banheiro). Evite locais próximos a barulhos assustadores, como atrás da máquina de lavar roupas, pois um susto durante o ato pode criar trauma permanente daquele espaço."
    },
    {
      title: "3. Tapete Higiênico vs. Jornal",
      content: "Embora o jornal seja mais barato, ele retém pouco odor, deixa as patas do cão sujas e mancha o piso de tinta. Dê preferência aos tapetes higiênicos descartáveis de boa qualidade. Eles possuem gel superabsorvente (evita patas molhadas) e atrativos olfativos que imitam feromônios caninos benéficos, facilitando a atração natural do animal."
    },
    {
      title: "4. Adaptação Dinâmica: Apartamentos vs. Casas Grandes",
      content: "Em apartamentos pequenos (até 60m²), 1 ou 2 tapetes bem posicionados em um único cômodo bastam. Em casas grandes ou sobrados, o filhote não aguenta correr um longo trajeto para ir ao banheiro. Você precisará posicionar várias 'estações' sanitárias (pelo menos 1 por andar ou cômodo principal) nas primeiras duas semanas, reduzindo o número progressivamente conforme ele amadurece."
    },
    {
      title: "5. Como Limpar os Acidentes Corretamente",
      content: "Esqueça desinfetantes clorados convencionais, água sanitária ou cândida. Eles contêm amônia, que é um subproduto químico idêntico ao presente na urina, estimulando o cão a urinar de novo ali. Use SOMENTE limpadores enzimáticos (conhecidos comercialmente como eliminadores de odores enzimáticos, contendo enzimas ativas que decompõem a molécula de ureia e o ácido úrico na raiz)."
    }
  ],
  checklist: [
    "Definir e limpar o local oficial das necessidades (longe de ração e cama).",
    "Comprar tapetes higiênicos adequados ao porte do cão.",
    "Comprar um borrifador de eliminador de odores enzimático (ex: Enzimac, Sanol Dog Enzimático, Herói).",
    "Remover ou suspender tapetes decorativos de tecido das áreas comuns de treino temporariamente.",
    "Garantir fita adesiva para fixar o tapete no chão (e na parede se for cão macho)."
  ],
  summary: "Uma infraestrutura correta previne 80% dos acidentes. Facilite a vida do seu cão fornecendo um banheiro confortável, limpo, seguro e estrategicamente posicionado."
};

export const specialModuleData = {
  title: "Módulo Especial: Soluções Para Casos Difíceis",
  subtitle: "O guia de emergência para problemas persistentes e condições atípicas",
  intro: "Cada cão é único. Idade, experiências passadas, tamanho do ambiente e temperamento afetam diretamente o ritmo de aprendizado. Aqui estão os protocolos de contingência para os cenários mais complexos relatados pelos nossos membros.",
  sections: [
    {
      title: "1. Filhotes Hiperativos (< 6 meses)",
      content: "Filhotes possuem atenção extremamente curta. Eles podem estar a caminho do tapetinho e esquecer no meio da jornada por verem um brinquedo. A solução é o confinamento assistido (cercado de treino grande). Mantenha o cachorro no cercado com o tapete ocupando 70% da área útil nos horários de pico. À medida que acertar 100% no cercado, aumente o tamanho da área livre a cada 3 dias."
    },
    {
      title: "2. Cães Adultos Nunca Treinados e Adotados",
      content: "Cães de abrigos ou que viveram na rua estão acostumados a superfícies naturais (terra, grama, asfalto). Eles estranham a textura do tapete higiênico. Técnica Secreta: Colete um pedaço pequeno de grama natural ou terra, envolva em um saquinho plástico perfurado e coloque em cima do tapete ou compre 'grama sintética com bandeja' e use o tapetinho por baixo. O estímulo tátil de pisar em superfícies semelhantes à natureza acionará o instinto urinário."
    },
    {
      title: "3. Demarcação em Apartamentos Pequenos vs. Casas Grandes",
      content: "Em apartamentos pequenos, o estresse por falta de enriquecimento ambiental gera marcação. Use difusores de feromônio canino (Adaptil) e brinquedos interativos de roer para reduzir a ansiedade. Em casas grandes, os acidentes ocorrem porque o cão julga que cômodos distantes são fora do seu 'ninho'. Limite o acesso a quartos distantes usando portõezinhos de bebê até que o hábito esteja assentado."
    },
    {
      title: "4. Regra Multi-Cães (Mais de um Cachorro)",
      content: "Por questões de hierarquia, cães não gostam de compartilhar o banheirinho sujo de outro. Regra matemática definitiva: O número de tapetes adequados na casa deve ser N+1 (onde N é o número de cães). Se você tem 2 cachorros, precisa de no mínimo 3 tapetes higiênicos ativos distribuídos, mantendo-os sempre limpos."
    },
    {
      title: "5. Cães Teimosos ou Ansiosos por Separação",
      content: "Cães 'teimosos' geralmente são cães entediados ou confusos. Já os cães ansiosos fazem marcas de xixi em formato de trilhas ou pingos pequenos perto da porta de saída quando você sai de casa. Não use confinamento pequeno para cães com ansiedade de separação extrema – isso aumenta o pânico. Deixe roupas velhas com seu cheiro perto do tapete higiênico para acalmá-los e faça treinos de dessensibilização nas saídas."
    }
  ],
  checklist: [
    "Adquirir cercado modular ou portão de bebê se deparar com filhote disperso.",
    "Para cães vindos de abrigo, providenciar grama sintética ou atrativo olfativo potente.",
    "Verificar se a proporção de tapetes atende à fórmula N+1 caso tenha mais de um pet.",
    "Garantir rotina rica em exercícios físicos e passeios diários para descarregar ansiedade."
  ],
  summary: "Não existem cães 'burros' ou impossíveis de treinar. O que existe é uma quebra de comunicação ou uma insistência em métodos punitivos que geram bloqueios de aprendizado no animal."
};

export const daysProtocolData: DayProtocol[] = [
  {
    dayNum: 1,
    title: "Reinício Comportamental",
    objective: "Fazer o cão zerar os velhos hábitos e entender qual será o novo local correto das necessidades.",
    tasks: [
      "Fazer varredura ambiental e limpeza de todos os antigos pontos de erro com eliminador enzimático.",
      "Montar o 'Quartel-General' do cão utilizando um cercado amplo de treino contendo: cama, potes de comida e água da extremidade esquerda, e 2 a 3 tapetes higiênicos colados cobrindo 60% do chão na extremidade direita.",
      "Apresentar o espaço ao pet calmamente, dando-lhe petiscos leves sobre o tapete para associar a pisada com bem-estar canino."
    ],
    signalsOfProgress: [
      "Cão aceita entrar no cercado sem choro insistente.",
      "Cão cheira voluntariamente a textura do tapete higiênico por alguns segundos."
    ],
    mistakesToAvoid: [
      "Dar bronca se ele errar perto do tapetinho. No Dia 1, qualquer aproximação verbal ou física deve ser positiva.",
      "Deixar o tapete encostado na ração."
    ],
    explanation: "Hoje é o dia do reset. O objetivo principal do confinamento no QG ou cercado é limitar drasticamente as opções de erro físico do cão, garantindo alta probabilidade de acerto. Se ele não consegue cometer acidentes em tapetes de tecido porque está em área segura, todo o processo se torna mais límpido para a cabeça do animal.",
    practicalExamples: [
      "Exemplo: Coloque o filhote no cercado logo após ele acordar pela manhã. Sente-se ao lado, em silêncio. No momento em que ele cheirar o chão e fizer xixi no tapete higiênico, faça uma festa verbal e entregue um petisco premium."
    ],
    checklist: [
      "Ambiente higienizado com composto enzimático.",
      "Cercado montado ou área restrita definida sem sofás antigos de tecido por perto.",
      "Primeira refeição fornecida dentro do cercado de treinamento."
    ],
    summary: "O primeiro dia pavimenta a estrada do sucesso. Ao eliminar as rotas físicas de erro, você passa a controlar as oportunidades de acertos."
  },
  {
    dayNum: 2,
    title: "Associação Positiva",
    objective: "Consolidar a conexão mental entre urinar sobre o tapete e ganhar prêmios incríveis.",
    tasks: [
      "Ter sempre petiscos moles supercheirosos cortados em tamanho micro nos bolsos.",
      "Capturar o momento exato em que o cão se posiciona para fazer xixi e falar suavemente um comando: 'Xixi aqui' ou 'Banheiro'.",
      "No segundo exato em que ele terminar de urinar, dar um petisco espetacular, elogiar calorosamente ('Muito bem!') e fazer cafuné."
    ],
    signalsOfProgress: [
      "Cão olha para você imediatamente após terminar as necessidades, demonstrando expectativa de receber uma recompensa.",
      "O animal pisa voluntariamente nos tapetes com frequência mais elevada."
    ],
    mistakesToAvoid: [
      "Entregar o petisco tarde demais. Se passar mais de 3 segundos do término, ele não associará a recompensa com o xixi, mas sim com o ato de sentar ou caminhar até você.",
      "Dar uma porção grande demais de petisco, que vá saciar o apetite dele rapidamente."
    ],
    explanation: "Cães agem por autointeresse biológico. Se urinar no tapete gera um pedaço espetacular de salsicha cozida ou fígado seco em menos de 2 segundos, enquanto urinar no tapete da sala gera isolamento, ele escolherá matematicamente o tapete higiênico todas as vezes.",
    practicalExamples: [
      "Exemplo prático: O cão está cheirando o tapete higiênico. Ele agacha. Não fale nada para não interromper. No instante em que ele soltar o jato final e levantar, diga 'Isso!' num tom alegre e entregue a recompensa em menos de 2 segundos."
    ],
    checklist: [
      "Petisqueira cheia de petiscos frescos cortados.",
      "Associação verbal do comando de necessidades realizada com sucesso pelo menos 3 vezes.",
      "Cronometragem rápida da entrega do prêmio abaixo dos 3 segundos cruciais."
    ],
    summary: "A rapidez e a qualidade da recompensa são as chaves da fixação neural do comportamento correto."
  },
  {
    dayNum: 3,
    title: "Rotina Inteligente",
    objective: "Antecipar-se à biologia do cão, sabendo exatamente os horários em que ele precisa evacuar.",
    tasks: [
      "Implementar uma tabela rígida de alimentação (dar ração apenas em horários fixos e retirar o pote após 20 minutos).",
      "Levar o cão voluntariamente ao tapete nos momentos de pico biológico.",
      "Aguardar com paciência por até 10 minutos nesses momentos, estimulando com repetições suaves do comando focado."
    ],
    signalsOfProgress: [
      "Cão apresenta um padrão biológico previsível: faz necessidades exatamente de 15 a 30 minutos após as refeições.",
      "Redução de 50% dos xixis espalhados de madrugada."
    ],
    mistakesToAvoid: [
      "Deixar ração disponível o dia todo (alimentação ad libitum). Cão que come a qualquer hora faz cocô a qualquer hora, tornando o adestramento impossível.",
      "Falta de persistência do tutor ao desistir após 2 minutos esperando sobre o tapete."
    ],
    explanation: "A digestão canina ativa o reflexo gastrolic, que induz a contração dos intestinos e esvaziamento urinário minutos após a ingestão de alimentos. Controlando o horário de entrada de água e comida, controlamos com precisão matemática o horário de saída.",
    practicalExamples: [
      "Exemplo da Tabela de Horários Caninos:\n- 07:00 -> Acordar + Ir direto ao Tapete\n- 07:30 -> Oferecer ração (Retirar pote às 07:50)\n- 08:15 -> Levar ao tapete (Pico Digestivo)\n- 12:00 -> Curta sessão de jogos + Levar ao tapete\n- 18:00 -> Segunda refeição do dia\n- 18:30 -> Levar ao tapete (Pico Digestivo)\n- 22:00 -> Último xixi antes de dormir."
    ],
    checklist: [
      "Pote de alimentação retirado após o término de tempo estipulado.",
      "Anotação de horários de evacuação realizada com precisão.",
      "Aguardado o tempo biológico mínimo após brincadeiras ativas."
    ],
    summary: "Cães prosperam em rotinas estruturadas. A previsibilidade reduz a ansiedade e garante acertos sistemáticos."
  },
  {
    dayNum: 4,
    title: "Eliminação dos Acidentes",
    objective: "Como agir corretamente durante deslizes e o que fazer para impedir repetições de maneira não agressiva.",
    tasks: [
      "Se encontrar o cão errando no flagra: faça um som de surpresa neutro e agudo ('Ops!', 'Ah, ah!'), pegue-o no colo com delicadeza e leve-o imediatamente para terminar em cima do tapete higiênico.",
      "Se ele terminar no tapetinho, mesmo que poucas gotas, faça uma festa gigante verbal e dê o petisco.",
      "Se encontrar o xixi já seco ou antigo: limpe em total silêncio absoluta, mantendo o cão longe da área visível enquanto você limpa."
    ],
    signalsOfProgress: [
      "Cão interrompe o jato de urina quando ouve seu som neutro e corre espontaneamente para o tapetinho.",
      "Diminuição drástica de atos feitos às escondidas."
    ],
    mistakesToAvoid: [
      "Esfregar focinho no xixi ou bater com chinelo. Isso não ensina o lugar certo, apenas ensina que urinar na sua presença é perigoso.",
      "Limpar a sujeira usando desinfetante com cloro ou amônia comum."
    ],
    explanation: "O segredo do redirecionamento é não punir, mas sim mudar o foco fisiológico. Se o cão se assusta negativamente com a bronca, a adrenalina bloqueia as funções de aprendizado. Um susto neutro e suave apenas pausa o reflexo, permitindo o redirecionamento ao local correto.",
    practicalExamples: [
      "Exemplo Real: Spike começa a agachar no tapete da sala. Você fala 'Ops!' alto, mas sem gritar. Ele ergue a cabeça assustado, prendendo o xixi. Você o pega de forma gentil e o coloca no tapete higiênico na área de serviço. Após 30 segundos ali, ele relaxa e termina o xixi. Você grita de alegria e oferece um pedaço de frango cozido."
    ],
    checklist: [
      "Sons neutros ensaiados pela família.",
      "Borrifador enzimático posicionado estrategicamente fora do alcance direto.",
      "Sessão de limpeza feita longe das vistas do pet."
    ],
    summary: "Erros são degraus para o aprendizado se soubermos redirecioná-los de forma inteligente e livre de violência."
  },
  {
    dayNum: 5,
    title: "Reforço de Acertos",
    objective: "Potencializar o valor cerebral do tapete higiênico do cão, tornando o lugar verdadeiramente amado.",
    tasks: [
      "Introduzir o conceito de 'Jackpot' (dar 3 a 5 pedaçõezinhos de recompensa ultra-especiais sucessivamente, um atrás do outro, após um acerto extraordinário feito de forma espontânea).",
      "Fazer festa teatral para criar liberação maciça de dopamina.",
      "Garantir incentivo sensorial de alto nível (toque suave na base do rabo ou peito do cão)."
    ],
    signalsOfProgress: [
      "Ao ouvir o som da festa ou ver o petisco, o cão vibra fisicamente em direção ao tapete higiênico.",
      "Cão procura o banheiro espontaneamente para fingir que faz xixi só para arrancar petisco de você (comportamento de barganha positiva)."
    ],
    mistakesToAvoid: [
      "Mudar o petisco de alto valor por comida sem graça comum de ração muito cedo.",
      "Fazer festa alta demais para cães extremamente sensíveis de temperamento tímido, assustando-os."
    ],
    explanation: "O cérebro canino registra as recompensas cumulativas. Dar pequenos pedaços sucessivos em intervalos de 1 segundo gera um estímulo neurológico de abundância maior do que dar um único pedaço gigante. O cão codifica: 'Esse lugar é uma máquina de ganhar prêmios multiplicados!'",
    practicalExamples: [
      "Exemplo do Jackpot: O cão vai sozinho até a área de serviço e faz cocô direitinho. Você corre, ajoelha-se perto dele, elogia e dá um petisco. Segundos depois, sorri e dá outro pedaço da mesma recompensa premium. Repete uma terceira vez com um elogio caloroso. Ele vai considerar aquele local a zona mais fantástica do universo."
    ],
    checklist: [
      "Estoque de recursos premium de alto valor prontos.",
      "Cão testado em comportamento de barganha espontânea no banheiro oficial.",
      "Treinamento do timing ideal do Jackpot pela família canina."
    ],
    summary: "Recompensar intensamente os acertos cria uma âncora de comportamento muito forte para ser quebrada por acidentes."
  },
  {
    dayNum: 6,
    title: "Controle de Ambiente",
    objective: "Regular gradativamente a expandibilidade do espaço residencial sem abrir frestas para novos erros.",
    tasks: [
      "Diminuir o número de tapetes extras na casa de forma moderada se estiver com mais de uma estação de necessidades.",
      "Utilizar portões articulados ou cercados móveis para fechar acessos a cômodos mais distantes.",
      "Criar zonas de supervisão estrita e ativa onde o cão só caminha se estiver sob os seus olhos."
    ],
    signalsOfProgress: [
      "O animal se acostuma a circular livremente apenas nas áreas permitidas, sem chorar perto de portas fechadas.",
      "Manuntenção da taxa de acertos mesmo com aumento sutil de espaço disponível."
    ],
    mistakesToAvoid: [
      "Liberar a casa inteira de uma só vez. A transição de 'confinamento completo' para 'liberdade total' deve durar semanas, não poucas horas.",
      "Esquecer portas de quartos abertas com colchas penduradas que tocam o chão."
    ],
    explanation: "Se o cachorro ganha liberdade ilimitada antes de consolidar o hábito higiênico primordial, ele vai se perder espacialmente na casa e voltar a evacuar em cantos mortos longe da sua visão (atrás de sofás, móveis, etc.). O controle de ambiente preserva a sua supervisão ativa.",
    practicalExamples: [
      "Exemplo de Ampliação Gradativa: Se o cão passou 5 dias acertando tudo no cercado amplo de treino de 2x2 metros, remova uma das cercas e libere toda a extensão apenas da cozinha e área de serviço, fechando a porta que conecta com a sala com um portãozinho de metal."
    ],
    checklist: [
      "Cômodos redundantes fechados ou protegidos por portõezinhos residenciais.",
      "Número de tapetes extras mantidos sob avaliação segura de progresso.",
      "Reduzido o tempo de confinamento absoluto para animais que mostraram excelente desempenho."
    ],
    summary: "Liberdade concedida sem maturidade comporta acidentes. Aumente o espaço habitável do pet com prudência científica."
  },
  {
    dayNum: 7,
    title: "Decodificando os Sinais",
    objective: "Identificar com rapidez os sinais corporais silenciosos e discretos que indicam necessidade de evacuação iminente.",
    tasks: [
      "Aprender a antecipar acidentes lendo a linguagem corporal analítica com checklist de picos comportamentais.",
      "Ao avistar o cão emitindo qualquer um dos sinais mapeados, faça a condução direcionada imediata dele ao tapete higiênico sem sobressaltos estressantes.",
      "Manter o cão na área do tapete até que os objetivos sejam concluídos com êxito fisiológico."
    ],
    signalsOfProgress: [
      "Tutor consegue perceber e antecipar acidentes antes mesmo da primeira gota tocar o piso residencial.",
      "O animal segue de forma dócil suas mãos ou o comando de condução de caminhada ao banheiro canino."
    ],
    mistakesToAvoid: [
      "Achar que o cão vai latir pedindo para usar o banheiro. A maioria dos cães emite apenas manifestações físicas discretas não vocais.",
      "Apressar a locomoção de captura assustando o cachorro e interrompendo o ciclo natural digestivo."
    ],
    explanation: "Cães expressam a ativação do centro intestinal através de padrões motores ancestrais clássicos: estimulação olfativa compulsiva do solo, rotação repetitiva sobre o próprio eixo traseiro e caminhada inquieta lateral. Detectar isso é salvar mais de 95% dos potenciais acidentes.",
    practicalExamples: [
      "Exemplo de leitura corporal: Mel está brincando com uma bolinha. De repente, solta o brinquedo, baixa a cabeça, e começa a cheirar o chão em zigue-zague rápido, ignorando o brinquedo. Ela começa a girar duas vezes no mesmo lugar. O tutor calmamente estende um tapete ou a guia suavemente ao cercado, onde em 1 minuto ela evacua com pleno sucesso."
    ],
    checklist: [
      "Checklist detalhado de sinais corporais memorizado de forma prática.",
      "Uso de técnicas de transição e locomoção calma sem assustar o cão.",
      "Interrupção oportuna das sessões de jogo quando surgirem sinais de fadiga intestinal."
    ],
    summary: "Seus olhos são os melhores aliados do cão. Ler o corpo do animal é estabelecer um canal de empatia higiênica imediata."
  },
  {
    dayNum: 8,
    title: "Construção de Hábito",
    objective: "Aproveitar o poder neural do encadeamento comportamental para consolidar o hábito no cerebelo canino.",
    tasks: [
      "Reduzir gradativamente a densidade visual dos banheiros de contingência caso ainda existam.",
      "Introduzir o hábito através de rotinas integradas permanentes (Passeio -> Banheiro -> Brincadeira).",
      "Começar a espaçar os prêmios materiais do Jackpot para incentivar a consolidação sem gerar desinteresse biológico."
    ],
    signalsOfProgress: [
      "Cão demonstra regularidade de caminhos domésticos, seguindo rotas mentais pré-fixadas até a área oficial sanitária.",
      "Acertos sistemáticos e facilidade cognitiva de execução do comando verbal em menos de 10 segundos de espera."
    ],
    mistakesToAvoid: [
      "Retirar todas as recompensas de alto valor abruptamente. A eliminação da comida deve ser gradual para evitar colapso do comportamento.",
      "Mover o local oficial do tapete higiênico neste momento inicial tão delicado."
    ],
    explanation: "A memória canina muscular funciona com repetição associativa sistemática de rotas. Ao consolidar um único local seguro higienizado, o cão passa a preferir instintivamente aquele ponto específico do ambiente residencial pelo cheiro estimulante e relevo de pisada.",
    practicalExamples: [
      "Exemplo prático: Marley acorda, estica o corpo preguiçosamente, caminha pela sala ignorando tapetes antigos de tecido, vai ao banheiro na área de serviço e faz xixi sem intervenção. O tutor o elogia com voz alegre e dá um carinho reforçado, mantendo a consistência emocional sem agitação estressante."
    ],
    checklist: [
      "Conduzido o cão à mesma rota de deslocamento doméstico pelo menos 5 vezes.",
      "Primeira redução parcial sistemática e monitorada da frequência absoluta de oferta de petiscos.",
      "Ausência de acidentes severos em ambientes centrais domésticos."
    ],
    summary: "Um hábito maduro é executado de forma automática e silenciosa pelo cérebro físico sem a necessidade de recompensas contínuas."
  },
  {
    dayNum: 9,
    title: "Correção de Recaídas",
    objective: "Como resetar o comportamento rapidamente caso ocorram deslizes emocionais ou regressões de rotina.",
    tasks: [
      "Identificar o fator raiz motivacional da recaída (Cio de pets vizinhos, estresse ambiental, mudanças de móveis, novos animais domésticos).",
      "Retornar temporariamente um passo atrás no funil de confinamento seguro (utilizar o cercado amplo nos momentos de maior fragilidade escolar).",
      "Higiene e esterilização química radical com concentrado enzimático em quaisquer novos cantos maculados de urina."
    ],
    signalsOfProgress: [
      "Cão retoma imediatamente o foco operacional de acertos após curta sessão de confinamento estratégico no cercado.",
      "Tutores diagnosticam fontes estressoras de forma analítica e as isolam."
    ],
    mistakesToAvoid: [
      "Interpretar a recaída como safadeza, vingança ou afronta do animal contra você.",
      "Aumentar o estresse da convivência através de castigos de isolamento longo e privação social."
    ],
    explanation: "Uma recaída pontual no adestramento canino é perfeitamente normal e biológica. Mudanças menores na dinâmica doméstica podem temporariamente desestabilizar as conexões construídas. Um retorno pragmático e calmo à estrutura inicial repara os circuitos neuronais destruídos.",
    practicalExamples: [
      "Exemplo de restauração rápida: Após o fim de semana em que houve visita de barulhentos amigos, Toby fez xixi ao pé da mesa. O tutor imediatamente limpou com Enzimac e retornou Toby ao cercado com comida nas refeições do dia seguinte por 24 horas. Toby acertou tudo dentro do cercado e voltou em seguida ao seu livre acesso seguro de rotina limpa."
    ],
    checklist: [
      "Fatores que causaram a instabilidade comportamental devidamente listados no diário.",
      "Isolamento térmico ambiental efetuado com aplicação química enzimática ativa imediata.",
      "Recaída superada sem gritos, punições físicas, ou qualquer estresse para as partes envolvidas."
    ],
    summary: "O progresso canino não é uma linha perfeitamente reta. Estabilidade vem da resiliência sistemática de rotinas e métodos."
  },
  {
    dayNum: 10,
    title: "Consolidação de Autonomia",
    objective: "Fazer o cão tomar a iniciativa de abandonar a brincadeira para ir ao banheiro e voltar em seguida.",
    tasks: [
      "Liberar o acesso total à sala e corredor de forma assistida de longa duração sem amarras físicas.",
      "Monitorar o pet à distância de modo invisível, sem intervir em seu deslocamento doméstico.",
      "Substituir 80% dos petiscos alimentares por um 'Super Reforço Social' (elogios, festas expansivas e carinho dedicado na barriga)."
    ],
    signalsOfProgress: [
      "Cão para espontaneamente de brincar com um brinquedo predileto, corre até o tapete higiênico oficial, faz xixi e retorna até você alegremente de rabo abanando.",
      "Níveis de acerto estáveis em 90% a 95% do volume higiênico total."
    ],
    mistakesToAvoid: [
      "Cessar 100% de qualquer feedback positivo ao pet. Ele precisa entender que acertar ainda continua sendo valorizado pela dinâmica familiar.",
      "Desistir de supervisionar de véspera os pontos quentes históricos residenciais de acidentes."
    ],
    explanation: "A autonomia real acontece quando o cão desenvolve autoconsciência de rotina espacial e prefere gastar energia indo ao seu banheiro por causa da memória olfativa do próprio tapete, que já substituiu o apelo visual de tapetes normais domésticos.",
    practicalExamples: [
      "Exemplo: Bilu está solto no quintal e na sala. Ele se recorda do xixi, caminha calmamente por toda a extensão do corredor até chegar na área de serviço, evacua sobre o tapete e retorna, ganhando um beijo e o elogio verbal dedicado de sua tutora."
    ],
    checklist: [
      "Caminhada individual voluntária ao local sanitário sem supervisão direta documentada por 2 dias seguidos.",
      "Feedback verbal e elogio aplicados em substituição pontual aos prêmios tradicionais alimentares.",
      "Sucesso definitivo do redirecionamento autônomo canino."
    ],
    summary: "A autonomia consagra o sucesso do treinamento. Seu cão agora aprendeu a gerenciar os impulsos corporais de forma higiênica e livre."
  },
  {
    dayNum: 11,
    title: "Manutenção e Blindagem",
    objective: "Garantir a estabilidade de longo prazo de hábitos sanitários prevenindo regressões de férias ou estresse.",
    tasks: [
      "Blindar o comportamento contra influências externas (Mudança de residência temporária, finais de semana fora, viagens de hotel).",
      "Espaçar e randomizar as recompensas físicas alimentícias de forma definitiva (dar petisco apenas em 1 a cada 5 acertos de modo alternado e impreciso).",
      "Manter o banheiro oficial impecavelmente limpo reduzindo o odor excessivo sem retirar os feromônios higiênicos caninos de marcação."
    ],
    signalsOfProgress: [
      "O comportamento mantém o índice máximo de acertos mesmo sob condições flutuantes de ambiente residencial.",
      "O animal responde a recompensas variáveis com a mesma motivação canina intacta."
    ],
    mistakesToAvoid: [
      "Deixar o tapetinho higiênico sujo e saturado por vários dias ao achar que ele já aprendeu. Cães odeiam banheiros encardidos e vão procurar superfícies limpas se necessário.",
      "Achar que o cão se tornou um 'robô' imutável e esquecer de elogiá-lo de vez em cansaços sazonais."
    ],
    explanation: "A ciência do condicionamento operante prova que esquemas de reforço intermitente e indeterminado (como o funcionamento de caça-níqueis) criam hábitos muito mais resistentes à extinção física do que recompensas contínuas previsíveis demais.",
    practicalExamples: [
      "Exemplo de reforço randômico: Bella vai sozinha ao tapete. Ela faz xixi. O tutor apenas diz 'Muito bem!' sorrindo. No dia seguinte, ela repete, e dessa vez o tutor abre o armário e lhe dá o melhor pedaço de carne seca. Bella continuará atenta e motivada por nunca saber se a recompensa incrível virá no próximo acerto."
    ],
    checklist: [
      "Esquema de reforço intermitente randômico estabelecido.",
      "Higiene constante da estação mantida rigorosamente pela família.",
      "Estabilidade de alta adaptabilidade comportamental comprovada."
    ],
    summary: "A manutenção preserva os hábitos de forma duradoura. Mantenha os estímulos corretos ativos e desfrute de uma casa eternamente limpa."
  },
  {
    dayNum: 12,
    title: "Consolidação Definitiva",
    objective: "Celebrar a conclusão escolar com planos estruturados de blindagem de hábitos de longo prazo e checklist de formatura.",
    tasks: [
      "Concluir as avaliações do diário computando mais de 90% de sucesso contínuo nas planilhas do aplicativo.",
      "Efetuar a transição definitiva para o modelo permanente de estilo de vida limpo pet.",
      "Gerar o Diploma Digital de Conclusão do PatasExpert no simulador de formatura!"
    ],
    signalsOfProgress: [
      "Níveis nulos ou insignificantes de acidentes residenciais reportados por 1 semana consecutiva.",
      "Sinergia de comunicação e harmonia familiar perfeita restabelecida na morada."
    ],
    mistakesToAvoid: [
      "Incorrer em relaxamentos excessivos nos horários fixos cruciais da alimentação.",
      "Deixar de comemorar e reconhecer a vitória de seu melhor amigo peludo."
    ],
    explanation: "Parabéns, seu cão completou o programa! A estrutura do circuito de hábitos foi inteiramente sedimentada em seu cerebelo límbico por meio de reforço afetivo contínuo, biologia comportamental direcionada e cuidado familiar dedicado.",
    practicalExamples: [
      "Exemplo final: Ao final deste 12º dia, preencha o painel digital final do applet do PatasExpert, marque o calendário como 100% concluído e registre o nome e raça do seu guerreiro canino para gerar o Certificado comemorativo e selar essa linda conquista conjunta."
    ],
    checklist: [
      "Calendário de 12 dias completado nas indicações virtuais do applet.",
      "Análise final das métricas de acertos-erros exibindo curvas excelentes de progresso.",
      "Geração bem-sucedida e salvamento virtual do merecido Diploma de Formado do pet."
    ],
    summary: "A reeducação comportamental canina liberta a harmonia de vida de seu lar. Crie com amor, guie com o correto reforço positivo e caminhe sempre de mãos dadas com a ciência do adestramento!"
  }
];

export const bonus1RewardsData = {
  title: "Bônus 1: Guia Completo de Recompensas de Alto Valor",
  subtitle: "O segredo para se tornar a pessoa mais interessante do mundo aos olhos do seu cão",
  intro: "Se você estiver usando a ração seca diária dele como recompensa pelo xixi certeiro, as chances de o comportamento se consolidar rápido são mínimas. Para o cão registrar a importância do acerto, a recompensa oferecida precisa ser considerada um 'Prêmio Extraordinário', um verdadeiro tesouro aromático e gustativo.",
  sections: [
    {
      title: "1. O que é um 'Petisco de Alto Valor'?",
      content: "Petiscos de alto valor são alimentos úmidos, macios, extremamente cheirosos e raros (que o cão nunca ganha na rotina comum). Cães respondem fortemente a texturas de proteína fresca de origem animal em temperatura morna ou temperatura ambiente."
    },
    {
      title: "2. O Ranking das Recompensas de Ouro 👑",
      content: "- Nível Divino: Peito de frango cozido desfiado (sem sal ou temperos), minúsculas tiras de fígado bovino desidratado, pedacinhos de salsicha cozida de frango (tamanho de meio grão de feijão para evitar excesso de sódio).\n- Nível Excelente: Petiscos comerciais de carne liofilizada e puras fitas de carne seca pet, cubos pequenos de queijo branco sem lactose ou coalho.\n- Nível Moderado: Petiscos bifinhos convencionais moles de pet shop, biscoitos caninos premium para treinamento de obediência."
    },
    {
      title: "3. O Poder dos Brinquedos e Elogios como Reforço",
      content: "Para cães hiperativos ou que não são motivados por comida (por exemplo, Border Collies e cães do tipo Spitz ou Terriers), o brinquedo pode ter peso muito maior do que petisco. Mantenha um brinquedo especial (como uma bolinha de tênis com som ou um mordedor de corda) escondido no armário. Ele só sai no segundo do acerto no banheiro oficial para uma breve e animada interação de cabo de guerra de 30 segundos!"
    },
    {
      title: "4. Regras do Negócio de Recompensas",
      content: "- Tamanho Miniatura: O petisco deve ser do tamanho de um grão de arroz ou de feijão. Queremos recompensar o paladar por repetições sem causar diarreia ou obesidade no pet.\n- Exclusividade Radical: O petisco de alto valor deve ser servido ÚNICA E EXCLUSIVAMENTE quando ele acertar o banheiro oficial. Jamais entregue fora de hora de adestramento ou para agradar de forma genérica."
    }
  ],
  checklist: [
    "Dividir os petiscos de treino em porções minúsculas numa petisqueira ou bolso antes do treino.",
    "Reservar 1 brinquedo queridinho exclusivamente para sessões pós-banheiro perfeito.",
    "Combinar a entrega física imediata com uma expressão de alta aprovação tonal ('Isso!', 'Muito Bem!')."
  ],
  summary: "Quem controla a recompensa favorita do cachorro tem em mãos a chave de controle de todo o comportamento animal."
};

export const faqList: FAQItem[] = [
  // XIXI (1 a 10)
  {
    id: 1,
    question: "Por que meu cachorro faz xixi logo depois de voltar do passeio de rua?",
    answer: "A rua é um ambiente carregado de estímulos ansiosos e cheiros de rivais. Muitos cães retêm a urina com medo de entregar sua localização física para outros predadores urbanos, relaxando a bexiga apenas ao retornar à segurança e calmaria do próprio lar. Para corrigir, passeie por trajetos mais sossegados e espere ele urinar na rua antes de retornar.",
    category: "xixi"
  },
  {
    id: 2,
    question: "Meu cachorro faz xixi de barriga para cima quando chego em casa, o que fazer?",
    answer: "Isso se chama 'micção por submissão' ou 'relação de excitação extrema'. É um comportamento instintivo de apaziguamento social. O cão não controla o esfíncter nesses segundos de forte inundação de adrenalina. Tratamento: Quando chegar em casa, ignore o cão completamente. Não fale, não olhe nos olhos e não o acaricie. Só dê atenção quando ele estiver calmo com as quatro patas assentadas no chão.",
    category: "xixi"
  },
  {
    id: 3,
    question: "Como remover completamente o cheiro do xixi antigo do piso doméstico?",
    answer: "Apenas limpadores biodegradáveis com enzimas ativas quebram quimicamente os cristais de ácido úrico presentes na urina que atraem o olfato canino de volta ao ponto do acidente. Dilua o produto diretamente sobre o local seco, deixe agir pelo tempo recomendado pelo rótulo do fabricante e enxugue em seguida.",
    category: "xixi"
  },
  {
    id: 4,
    question: "Por que cães machos fazem xixi levantando a pata por toda a casa?",
    answer: "Este é um comportamento demarcatório hormonal acionado após a puberdade física do animal (entre 6 e 9 meses). Eles espalham urina em planos verticais (pés de mesa, portas, cortinas) para demarcar limites de posse territorial de ninho e status hierárquico. A castração oportuna, o adestramento de imposição de limites domésticos e a fixação vertical de tapetes ajudam no controle doméstico imediato.",
    category: "xixi"
  },
  {
    id: 5,
    question: "É normal o cão fazer xixi quando se assusta com barulhos ou trovões?",
    answer: "Sim, o pânico súbito ativa o sistema nervoso central simpático, causando contração abrupta da vesícula urinária no momento de fuga ou congelamento defensivo. Não puna esse ato jamais, pois ele foi fruto de colapso de estresse químico, não de rebeldia.",
    category: "xixi"
  },
  {
    id: 6,
    question: "Meu cachorro faz xixi bem pertinho do tapete higiênico, mas não exatamente em cima. Por quê?",
    answer: "As causas clássicas são: 1) O local do tapete está muito sujo (cães odeiam pisar em urina saturada); 2) O tapete é muito pequeno para o porte (ele pisa com duas patas dianteiras dentro e julga que o corpo inteiro já está inserido); 3) Superfície do piso escorregadia ao redor. Corrija colando dois tapetes juntos para ampliar a área útil sanitária.",
    category: "xixi"
  },
  {
    id: 7,
    question: "Devo dar bronca se pegar meu cachorro no flagra fazendo xixi errado?",
    answer: "Não dê broncas severas agressivas. Um grito hispânico ou agressão faz o pet se convencer de que urinar perto de humanos é perigoso, levando-o a cometer acidentes ocultos sob móveis ou a ingerir fezes. Faça apenas um som neutro de alerta físico ('Ops!') para congelar instintivamente o ato fisiológico e redirecione sem brigar ao tapete correto.",
    category: "xixi"
  },
  {
    id: 8,
    question: "Qual a frequência normal em que um filhote precisa fazer xixi por hora?",
    answer: "A regra matemática de bolso é: Idade em meses convertido em horas. Um filhote de 2 meses só consegue reter biologicamente a urina por no máximo 2 horas em repouso. Em atividade de brincadeira ativa, esse tempo cai drasticamente para a cada 20 ou 30 minutos.",
    category: "xixi"
  },
  {
    id: 9,
    question: "Por que ele faz xixi na minha cama ou no sofá doméstico?",
    answer: "Cápsulas de repouso (como camas e sofás) concentram forte o cheiro dos donos de matilha (o que traz bem-estar de segurança) e possuem texturas ultra-absorventes de tecido que acolhem perfeitamente as necessidades sem respingos indesejáveis. Bloqueie fisicamente o acesso a esses estofados até estabilizar as semanas de treino higiênico.",
    category: "xixi"
  },
  {
    id: 10,
    question: "Castrar o cachorro resolve definitivamente o problema de demarcação territorial de xixi?",
    answer: "A castração elimina ou reduz significativamente a demarcação territorial em cerca de 60 a 80% dos casos se realizada antes que a atitude territorial se transforme em fixação neurótica ou vício mental repetitivo decorrente de anos de hábito.",
    category: "xixi"
  },

  // COCÔ (11 a 20)
  {
    id: 11,
    question: "Por que meu cachorro come as próprias fezes após defecar (coprofagia)?",
    answer: "Isso pode derivar de fatores nutricionais (má absorção de nutrientes, vermes intestinais), mas na grande maioria das vezes a causa é o medo de punição física doméstica. Quando o tutor briga agressivamente por fezes feitas nos cômodos, o cão passa a 'fazer desaparecer as provas do crime' gerando o hábito de engoli-las na sua ausência. Corrija cortando broncas e limpando sem o cão ver.",
    category: "coco"
  },
  {
    id: 12,
    question: "Meu cão só faz cocô escondido atrás do sofá ou da cortina. Por quê?",
    answer: "Isso demonstra histórico severo de punições erradas sofridas do tutor nos atos higiênicos públicos. O cão ligou o ato físico à raiva do tutor, de modo que ele não para de eliminar fezes (pois necessita sobreviver), mas escolhe zonas ocultas fora de seu campo de visão para evacuar em segurança.",
    category: "coco"
  },
  {
    id: 13,
    question: "Como alinhar o horário do cocô com a rotina de alimentação canina?",
    answer: "Retire o hábito de comida disponível 24h por dia. Alimente nas exatas mesmas horas do relógio. A fisiologia digestiva de trânsito canino induz a evacuação de 15 a 45 minutos após a alimentação sólida principal diária. Fique ao lado do tapete nestes horários de acionamento do relógio biológico.",
    category: "coco"
  },
  {
    id: 14,
    question: "Por que o meu cachorro roda tanto de forma repetitiva antes de fazer cocô?",
    answer: "Este é um comportamento canino ancestral instintivo. Rotações repetitivas servem para amassar capins verdes da natureza para eliminar perigos ocultos de cobras e insetos rasteiros de perigo, além das teorias geofísicas de alinhamento com os eixos planetários magnéticos Norte-Sul para alívio tensional.",
    category: "coco"
  },
  {
    id: 15,
    question: "É mais difícil e complexo treinar o cocô do que ensinar o xixi?",
    answer: "Não necessariamente, mas o cocô exige esforço muscular voluntário maior do animal e geralmente acontece apenas com a movimentação ativa do trânsito gastrointestinal. Passear e brincar são excelentes motivadores motores para acelerar os acertos nos banheiros.",
    category: "coco"
  },
  {
    id: 16,
    question: "O que fazer se as fezes do pet estiverem amolecidas de trânsito e ele errar?",
    answer: "A instabilidade digestiva por amolecimento de fezes enfraquece o controle anal, impossibilitando cometer o deslocamento higiênico correto. Corrija a alimentação, investigue alergias ou vermes com um médico veterinário oficial e restabeleça o equilíbrio digestivo.",
    category: "coco"
  },
  {
    id: 17,
    question: "Meu cachorro faz xixi no tapete com frequência, mas o cocô ele só faz fora. Como resolver?",
    answer: "O cocô costuma demandar área e amplitude de locomoção e circulação maior para o animal se preparar do que o xixi. Compre um tapete maior ou utilize dois tapetes higiênicos colados lado a lado formando uma zona de defecação ampliada.",
    category: "coco"
  },
  {
    id: 18,
    question: "Por que ele faz cocô logo após brincar ativamente pela casa?",
    answer: "A atividade física vigorosa gera estimulação muscular abdominal vigorosa acelerando as contrações peristálticas intestinais de expulsão fecal canina. Conduza-o direto ao vestiário canino oficial logo após o fim da brincadeira.",
    category: "coco"
  },
  {
    id: 19,
    question: "Meu cachorro faz cocô em cima dos tapetes de pano da casa. Como tratar?",
    answer: "Remova permanentemente todos os tapetes de tecido domésticos comuns das salas e quartos nas primeiras semanas de protocolo das necessidades. Cães confundem tecidos macios comuns com materiais higiênicos por conveniência tátil tensional canina.",
    category: "coco"
  },
  {
    id: 20,
    question: "É comum o cão fazer cocô várias vezes durante o ciclo noturno de sono?",
    answer: "Não é fisiológico. Cães adultos saudáveis desaceleram o metabolismo intestinal à noite. Se acontecer de madrugada, divida as refeições diárias em porções moderadas e evite fornecer alimentos sólidos de digestão pesada após as 19h.",
    category: "coco"
  },

  // TAPETE HIGIÊNICO (21 a 27)
  {
    id: 21,
    question: "Como escolher o melhor tamanho e marca de tapete higiênico?",
    answer: "Para cães filhotes de pequeno porte (Poodle, Maltês, Shih Tzu), tapetes de 60x60cm bastam. Para cães de porte médio a gigante (Labrador, Golden Retriever, Boxer), use modelos extragrandes com área de captação mínima de 80x80cm ou junte dois tapetes standard.",
    category: "tapete"
  },
  {
    id: 22,
    question: "Posso utilizar jornal impresso clássico em substituição ao tapete descartável?",
    answer: "Embora mais barato, o jornal apresenta baixa retenção física de odores, vaza para o assoalho, mancha as patinhas caninas com tinta que em seguida mancham sofás, e não contêm atrativos olfativos de marcação benéfica para o aprendizado canino rápido.",
    category: "tapete"
  },
  {
    id: 23,
    question: "Como fixar o tapete de forma vertical para cães machos adultos?",
    answer: "Prenda metade do tapete no solo e a outra metade fixa na parede com tiras de fita crepe ou fita adesiva de qualidade nos cantos em formato de 'C' ou em noventa graus (90º), protegendo a pintura física de sua casa.",
    category: "tapete"
  },
  {
    id: 24,
    question: "Com que frequência devo substituir o tapete higiênico descartável do chão?",
    answer: "Para manter a assepsia do ambiente e das patas, retire e descarte o tapete quando avistar saturação visual excessiva de poças (geralmente a cada 3 a 5 xixis para cães de pequeno porte, e diariamente para cães de médio porte).",
    category: "tapete"
  },
  {
    id: 25,
    question: "Meu filhote fica rasgando ou mastigando o tapete higiênico, como impedir?",
    answer: "Esse é um comportamento gerado por tédio, ansiedade ou dentição inflamada. Utilize bandejas plásticas com grade protetora travada por cima do tapete (sanitários caninos de grade) para isolá-lo de dentes ou use fita adesiva colando todas as extremidades rígidas no azulejo.",
    category: "tapete"
  },
  {
    id: 26,
    question: "Posso lavar e reaproveitar os tapetes higiênicos normais descartáveis?",
    answer: "Modelos tradicionais descartáveis possuem polímeros de gel superabsorvente que se rompem se lavados, destruindo o enchimento. Para reutilizar, adquira modelos ecológicos laváveis de pano pet estruturado oficiais para reutilização sistemática em máquina de lavar.",
    category: "tapete"
  },
  {
    id: 27,
    question: "Atrativos químicos artificiais ('Xixi Sim' / 'Xixi Não') ajudam no processo?",
    answer: "Os atrativos químicos 'Xixi Sim' funcionam estimulando os receptores olfativos com traços de ureia fictícia, ajudando a direcionar cães desorientados. Use-os com economia gotejando no centro do tapete a cada troca diária acompanhado do reforço afetivo.",
    category: "tapete"
  },

  // FILHOTES (28 a 35)
  {
    id: 28,
    question: "Até que idade de desenvolvimento é normal o filhote cometer deslizes residenciais?",
    answer: "Até entre 5 e 6 meses de vida o amadurecimento físico neurológico do esfíncter ainda está se desenvolvendo, de forma que pequenos desvios higiênicos domésticos esporádicos fazem parte do ciclo normal se submetido a mudanças de rotina.",
    category: "filhotes"
  },
  {
    id: 29,
    question: "Como treinar as necessidades de filhotes antes de terminar o ciclo completo de vacinação?",
    answer: "Cães com imunidade incompleta não devem descer a rua de terra urbana comum. Treine-os inteiramente dentro de casa focado no confinamento suave de cercados e banheirinhos em área de serviço ou áreas reservadas com azulejo limpo.",
    category: "filhotes"
  },
  {
    id: 30,
    question: "Quantos tapetes higiênicos devo espalhar pela casa nas semanas de início de treino?",
    answer: "Filhotes possuem atenção espacial curtíssima. É recomendável espalhar pelo menos 3 a 4 tapetes higiênicos em cômodos diferentes de passeio comum, reduzindo o contingente gradualmente e puxando para o cômodo definitivo ao longo das semanas.",
    category: "filhotes"
  },
  {
    id: 31,
    question: "Como acostumar o filhote a permanecer sem chorar no cercadinho higiênico?",
    answer: "Nunca use o cercado de forma restritiva punitiva. Torne o ambiente confortável com mordedores recheáveis (Kong), ossinhos, camas acolhedoras e alimente-o exclusivamente dentro de suas dependências domésticas para criar laços positivos fortes de ninho seguro.",
    category: "filhotes"
  },
  {
    id: 32,
    question: "Meu filhote faz xixi mais de vinte vezes por dia. Isso entra em padrões de normalidade?",
    answer: "Sim, filhotes têm rins e bexigas acelerados e consomem líquidos várias vezes ao dia. Se as micções forem em pequenos pingos sucessivos com sinais óbvios de dor ou lambedura, investigue infecções bacterianas com exame veterinário imediato.",
    category: "filhotes"
  },
  {
    id: 33,
    question: "Como agir diante do choro do filhote acordado à noite perto do tapete higiênico?",
    answer: "Se ele acordar chorando de madrugada, conduza-o silenciosamente ao banheiro com luzes baixas sem interagir com brincadeiras ou comemorações agitadas. Assim que ele urinar, de forma calma o recoloque no ninho de dormir sem agitação e retorne à cama.",
    category: "filhotes"
  },
  {
    id: 34,
    question: "Quando posso iniciar a redução de tapetes de contingência para filhote treinado?",
    answer: "Inicie o encolhimento de banheiros extras apenas após o pet acumular 7 dias seguidos de plenos acertos na casa inteira. Remova 1 tapete a cada 3 dias monitorando com precisão os resultados higiênicos do pet.",
    category: "filhotes"
  },
  {
    id: 35,
    question: "Meu filhote teima em dormir ou brincar em cima do tapete higiênico limpo. O que faço?",
    answer: "Isso acontece pois sua cama de dormir não está confortável o suficiente ou o chão está muito frio. Garanta uma cama maior e mais fresca fora do quadrante do tapetinho e mova as rações e águas para a direção oposta para demarcar os territórios de ninho.",
    category: "filhotes"
  },

  // CÃES ADULTOS (36 a 42)
  {
    id: 36,
    question: "É realmente possível adestrar cachorros adultos ou idosos viciados em erros de casa?",
    answer: "Sim, absolutamente! O cérebro canino preserva neuroplasticidade saudável de novas conexões higiênicas durante toda a sua escala vitalícia. Apenas adestre focando na remoção química profunda de odores passados e use petiscos muito mais valiosos para competir com velhos vícios.",
    category: "adultos"
  },
  {
    id: 37,
    question: "Como treinar em casa cães resgatados que só sabiam evacuar nas ruas?",
    answer: "Adestre de forma associativa tátil: envolva terra fresca ou grama em folha plástica e deponha sobre o tapetinho higiênico limpo em casa para acionar receptores naturais caninos de pisada saudável e marque os acertos em casa com festas enormes.",
    category: "adultos"
  },
  {
    id: 38,
    question: "Por que meu cão treinado de repente passou a errar o local após meses acertando tudo?",
    answer: "As principais causas envolvidas em regressões abruptas são clínicas ou psicológicas (como estresse por barulho doméstico, novos pets na casa, solidão crônica, ou dores articulares e cistite no trato urinário). Leve ao veterinário se persistir sem motivos plausíveis.",
    category: "adultos"
  },
  {
    id: 39,
    question: "Cães de raças micro (Miniatura) são fisiologicamente mais trabalhosos de treinar?",
    answer: "Sim, raças miniatura do pet business (como Yorkshire, Pinscher e Chihuahua) têm bexigas minúsculas com metabolismo ultrarrápido necessitando evacuar em velocidade maior, além do fato de que seus xixis são discretos e passam despercebidos pelo tutor.",
    category: "adultos"
  },
  {
    id: 40,
    question: "Meu adestrado só evacua se o tutor estiver olhando. Como garantir independência?",
    answer: "Isso denota fobia de isolamento ou excesso de vigilância. Vá dando passos para trás enquanto ele inicia o ritual e, ao longo dos dias, assista de fora do cômodo ou por trás de frestas de portas, elogiando e recompensando logo após a micção.",
    category: "adultos"
  },
  {
    id: 41,
    question: "Como fazer a transição higiênica de cão criado em quintal cimentado para tapete de apartamento?",
    answer: "Colete um tapete descartável, urine um pouco de poça passada dele por cima para impregnar o odor higiênico de ninho no pano e estenda no novo terraço residencial limitando os espaços de fuga higiênica nas refeições pós-alimentares.",
    category: "adultos"
  },
  {
    id: 42,
    question: "Animais idosos acometidos por dores articulares e incontinência: como readequar o treino?",
    answer: "Cães idosos sofrendo de osteoartrite relutam em caminhar sobre superfícies com degraus de plástico rígido sanitário ou caminhar longas distâncias por dor nas costas. Distribua mais tapetes finos e macios nas áreas próximas de descanso do pet idoso.",
    category: "adultos"
  },

  // RECOMPENSAS E ACIDENTES (43 a 50)
  {
    id: 43,
    question: "Se eu adestrar usando carinhos ou cafunés leves em vez de comida de alto valor, funciona?",
    answer: "Para comportamentos refinados complexos como controle urinário higiênico, o carinho comum tem carga emocional motivacional levemente baixa nas primeiras semanas quando comparada ao sabor espetacular de carnes frescas e petiscos de frango cozido.",
    category: "recompensas_acidentes"
  },
  {
    id: 44,
    question: "O que fazer se o tutor encontrar o xixi horas depois já seco no tapete da sala?",
    answer: "Absolutamente nada em ralação ao cão. Limpe o desastre em silêncio absoluto sem interações e afaste o cão de olhar o pano de assepsia. Broncas de horas passadas são incapazes de ligar correlações lógicas no córtex canino, gerando apenas fobias de tutor.",
    category: "recompensas_acidentes"
  },
  {
    id: 45,
    question: "Como criar a receita caseira perfeita de vinagre e bicarbonato para lavagem?",
    answer: "Limpe o grosso do líquido com papel absorvente. Aplique generosas gotas de vinagre de álcool branco destilado puro por cima com pó fino de bicarbonato de sódio. Abafe com pano por 10 minutos, esfregue e seque. O vinagre neutraliza a amônia orgânica urinária.",
    category: "recompensas_acidentes"
  },
  {
    id: 46,
    question: "O que é a famosa regra de 'Reforço Oportuno em 2 Segundos'?",
    answer: "A neurofisiologia canina conecta comportamentos a prêmios em janela de tempo de reflexo de apenas dois segundos. Se premiar no terceiro segundo em diante, o pet já associará e registrará a recompensa pela ação mecânica subsequente como caminhar ou sentar.",
    category: "recompensas_acidentes"
  },
  {
    id: 47,
    question: "Cães sentem sentimentos de culpa ou rancor após serem repreendidos rudemente no xixi?",
    answer: "Não. A clássica cara de 'olhos esbugalhados baixos e orelhas caídas' investigada pela ciência revela apenas postura pacífica de pânico defensivo perante a fúria corporal humana instável atual, sem qualquer correlação cognitiva com a urina feita passada.",
    category: "recompensas_acidentes"
  },
  {
    id: 48,
    question: "Posso utilizar em fatias queijo ou embutidos humanos no dia a dia como recompensa premium?",
    answer: "Eventualmente peito de frango cozido sem sal ou ricota magra sem lactose são excelentes. Evite frios temperados clássicos como mortadela ou bacon frito gorduroso pela altíssima concentração de sal e conservantes que agridem rins e rins dos pets machos.",
    category: "recompensas_acidentes"
  },
  {
    id: 49,
    question: "Como realizar a transição do petisco físico alimentar para elogios orais sem declínios de regras?",
    answer: "Inicie o esquema intermitente: dê prêmios higiênicos esporádicos e aleatórios associados sempre com a exclamação social ('Isso!'). Ao longo das quinzenas, o cão continuará motivado sabendo da probabilidade permanente de prêmios se mantiver os banheiros limpos.",
    category: "recompensas_acidentes"
  },
  {
    id: 50,
    question: "Como controlar a demarcação higiênica em hotéis e casas de visitas de viagens?",
    answer: "Carregue consigo um tapete já levemente maculado do cheiro do seu cão de sua casa. Deposite no banheiro do hotel tão logo adentre ao local. Isso cria um referencial territorial de ninho e banheiro imediato para o pet idoso ou adulto em viagens.",
    category: "recompensas_acidentes"
  }
];
