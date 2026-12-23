// El orden de esta lista determina el del catálogo y de los destacados.
// Para añadir otro caso basta con un id único (letras, cifras y guiones),
// título, categoría, pregunta y descripción. Los demás campos son opcionales.
// Para un nombre largo, usa tituloCorto solo en portada. Escribe una
// pregunta breve. El catálogo y la ficha mostrarán siempre el nombre completo.
// Hazlo visible en portada con destacado: true. Cada enlace es [texto, ruta].
const proyectos = [
  {
    id: "inference-lab",
    titulo: "Inference Lab",
    categoria: "AI evaluation",
    pregunta: "What does a 22/24 tie hide?",
    descripcion: "I wanted to see whether increasing reasoning effort from medium to high would resolve the model's errors. I gave both settings the same 24 questions and then repeated the test.",
    destacado: true,
    tecnologias: ["Python", "SQLite", "JavaScript"],
    aportacion: "I chose to compare errors question by question, repeat the test and extend it to orders and billing. I used AI assistance to prepare the cases, develop the code and verify the calculations.",
    limite: "These two runs reuse the same questions at the effort settings requested in Codex. Fresh tasks are needed to see whether the result generalises.",
    enlaces: [
      ["Open the guided Lab demo", "../lab/en.html?v=bi1#ejemplo"],
      ["Inventory and confidence case study", "../lab/lab-1-en.html"],
      ["Print scheduling case study", "../lab/lab-4-en.html"],
      ["Inspect the original answers", "../lab/explorar.html?lang=en&v=bi1#empate"],
      ["View code and tests", "https://github.com/lfgcg27/inference-lab"]
    ]
  },
  {
    id: "orderlens",
    titulo: "OrderLens",
    categoria: "Automation and SQL",
    pregunta: "Why does €60 in sales show up as €100?",
    descripcion: "A fictional stationery shop is deciding how much to invest in its store and website. Before comparing channels, it needs to find out why its report overstates sales by €40.",
    destacado: true,
    tecnologias: ["Python", "SQLite", "HTTP"],
    aportacion: "I decided when to count a sale and when to review it. I defined separate rules for amount and channel conflicts and used AI assistance to implement and test them in Python and SQL.",
    limite: "Both cases use synthetic data. The €40 discrepancy comes from the simulated report. The demo replays results from two local exercises in Python and SQLite.",
    enlaces: [["View code and tests", "https://github.com/lfgcg27/orderlens"]]
  },
  {
    id: "alfred",
    titulo: "Alfred",
    categoria: "Personal assistant",
    pregunta: "When should an assistant act or stop?",
    descripcion: "I designed an assistant that adapts how it works to each request. Explore when it reads memory, delegates or waits for approval.",
    destacado: true,
    tecnologias: ["Codex", "Python", "SQLite", "JavaScript", "n8n"],
    aportacion: "I set the boundaries for what the assistant could do on its own and what required my approval. I used AI assistance to build a standalone portfolio edition with fictional examples and recovery tests.",
    limite: "The map illustrates the original assistant architecture. The delivery exercise replays Python and SQLite results with a simulated inbox. The quote walkthrough shows recorded local n8n runs with fictional documents. The website runs offline without accessing accounts or running agents."
  }
];
