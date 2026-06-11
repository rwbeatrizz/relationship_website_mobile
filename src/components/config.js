const config = {
  /* 
  ████████████████████████████████████████
  🔧 BASIC SETTINGS (EDIT FREELY)
  ████████████████████████████████████████
  */

  // 🔐 Passcode Page
  correctPasscode: "1512", // Change this to any 4-digit code (the passcode for access)
  passcodeTitle: "Digite a senha", // Title displayed on the passcode entry page
  successMessage: "Yayy!! (^^)", // Message shown upon successful passcode entry
  redirectMessage: "Redirecionando...", // Message displayed while redirecting after success
  incorrectPasscodeMessage: "Senha incorreta, dica: o dia que a gente se conheceu!", // Message shown for incorrect passcode
  cancelButtonText: "Cancel", // Text for the cancel button

  // 🔍 Question Page
  searchPlaceholder: "Search Google or type a URL", // Placeholder text in the search input
  trendingTitle: "Tendências de pesquisas", // Title for the trending searches section
  trendingSearches: [
    "Por que a Bia sempre tem razão?", // Example trending search query
    "Por que a Beatriz me ama mais?", // Another example query
    `Aniversário da Bia (porque esqueço)`, // A personalized trending search
  ],
  proTip: 'Uma dica: tente pesquisar "Por que deveria dar outra chance para nós?" ;)', // Helpful tip for users

  // ⏳ Timer Page
  anniversaryDate: "2025-12-15", // 📅 Set your anniversary date here (used for the timer)
  timerTitle: "Nos conhecemos há:", // Title displayed on the timer page
  timerMessage: "... e eu não quero que um dia esse relógio pare de contar <3", // Message shown alongside the timer
  timeUnits: {
    days: "Dias", // Label for days in the timer
    hours: "Horas", // Label for hours in the timer
    minutes: "Minutos", // Label for minutes in the timer
    seconds: "Segundos", // Label for seconds in the timer
  },

  // 📸 Recap Page
  recapTitle: "Vamos reviver nosso tempo juntos", // Title for the recap page
  clickMeText: "Clique em mim!", // Text prompting users to interact

  recapSections: [
    { label: "Mensagens", path: "/recap/message", icon: "Message" }, // Section for messages
    { label: "Fotos", path: "/recap/pictures", icon: "Image" }, // Section for pictures
    { label: "Música", path: "/recap/music", icon: "Music" }, // Section for music
  ],

  // 🎵 Music Page
  musicTitle: "Músicas que me lembram você", // Title for the music page
  musicGallery: [
    {
      title: "Vamos fugir", // Title of the song
      artist: "MC Cabelinho", // Artist of the song
      left: "5%", // Positioning on the page
      top: "5%", // Positioning on the page
    },
    {
      title: "10 Minutos de Freestyle ",
      artist: "Oruam",
      left: "40%",
      top: "15%",
    },
    {
      title: "ACÚSTICO DO LITTLE - PT 1",
      artist: "MC Cabelinho",
      left: "15%",
      top: "40%",
    },
    {
      title: "Desliga e Vem",
      artist: "Exaltasamba",
      left: "30%",
      top: "75%",
    },
    {
      title: "Mulher De Fases",
      artist: "Raimundos",
      left: "5%",
      top: "65%",
    },
    {
      title: "Essência Da Paixão",
      artist: "Grupo Revelação",
      left: "25%",
      top: "90%",
    },
    {
      title: "Heartbreaker",
      artist: "Justin Bieber",
      left: "35%",
      top: "50%",
    },
    {
      title: "White Ferrari",
      artist: "Frank Ocean",
      left: "10%",
      top: "25%",
    },
  ],

    // 📝 Message Recap Page
    messageTitle: "Nossas Conversas", // Title for the messages recap page
    messageGallery: [
      { title: "15 de dezembro ,2025", description: "Nossa primeira conversa. Mal sabíamos que aquela não seria uma data qualquer (imagem ilustrativa)" }, // Message entry
      { title: "🤔💭", description: "A primeira vez que você disse que me amava. Você, toda emocionada, falou primeiro. Eu nunca vou esquecer aquele momento (imagem ilustrativa)." },
      { title: "22 de janeiro, 2026", description: "A nossa primeira briga. Foi naquele dia que entendi que ela não era apenas alguém que eu gostava; era a pessoa com quem eu queria continuar a minha vida." },
    ],
  
    // 📸 Picture Recap Page
    pictureTitle: "Nossas Fotos", // Title for the pictures recap page
    pictureGallery: [
      { title: "  ", description: "  Eu espero que um dia possamos completar este espaço com as nossas fotos.   " }, // Picture entry
      { title: "  ", description: "  " },
      { title: "  ", description: "  " },
    ],
  

  // 💌 Love Letter Page
  loveLetterMessage: "Oi, eu só queria dizer que te amo muito.", // Message displayed on the love letter page

  // 🎇 Closing Page
  closingMessage: "Obrigada por tudo! E, independentemente do tempo, da distância ou da situação, saiba que sempre vou torcer por você. Se algum dia precisar de ajuda ou apenas de alguém para te ouvir, sempre estarei aqui. E feliz aniversário! 💖", // Closing message displayed

  /* 
  ████████████████████████████████████████
  ⚠️ ADVANCED SETTINGS (DO NOT TOUCH UNLESS YOU KNOW WHAT YOU'RE DOING)
  ████████████████████████████████████████
  */

  // 📌 Paths (Only change if you are a developer or modifying routes)
  redirectPath: "/question", // Path to redirect after passcode entry
  timerRedirectPath: "/timer", // Path to redirect to the timer page
  questionRedirectPath: "/question", // Path to redirect to the question page
  recapRedirectPath: "/recap", // Path to redirect to the recap page
  recapPreviousPage: "/timer", // Path to the previous page in the recap
  recapNextPage: "/letter", // Path to the next page in the recap
  letterNextPage: "/closing", // Path to the next page after the letter
  letterPreviousPage: "/letter", // Path to the previous page before the letter
  previousPageText: "Previous page", // Text for the previous page button
  nextPageText: "Next page", // Text for the next page button

  // 🔍 Search Queries (Only change if modifying search functionality)
  correctSearchQueries: [
    "Por que deveria dar outra chance para nós?", // Example of a correct search query
    "por que deveria dar outra chance para nós?", // Another example of a correct search query
  ],
};

export default config;
