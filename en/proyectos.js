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
    pregunta: "I compare AI answers and check where they go wrong.",
    resumen: "Compare AI mistakes with verified answers",
    funcion: "A tool for comparing AI responses and finding out where each model goes wrong.",
    descripcion: "I wanted to know whether asking a model to reason more would prevent mistakes. I gave it the same questions at two reasoning levels, checked each answer with Python and ran the test again. I also tested orders and invoice checks.",
    pistaSiguiente: "Compare AI mistakes",
    destacado: true,
    tecnologias: ["Python", "SQLite", "JavaScript"],
    aportacion: "I chose to compare errors question by question, repeat the test and extend it to orders and billing. I used AI assistance to prepare the cases, develop the code and verify the calculations.",
    limite: "These two runs reuse the same questions at the effort settings requested in Codex. Fresh tasks are needed to see whether the result generalises.",
    enlaces: [
      ["Try the demo · 3 steps", "../lab/en.html?desde=ficha&v=pasos-2712-1#ejemplo"],
      ["Inventory · When to review an AI answer", "../lab/lab-1-en.html?desde=ficha&v=pasos-2712-1"],
      ["Print shop · How to schedule new orders", "../lab/lab-4-en.html?desde=ficha&v=pasos-2712-1"],
      ["View the evaluation code and tests on GitHub", "https://github.com/lfgcg27/inference-lab"]
    ]
  },
  {
    id: "orderlens",
    titulo: "OrderLens",
    categoria: "Automation and SQL",
    pregunta: "I find duplicate sales when joining records.",
    resumen: "Check sales and channels without counting orders twice",
    funcion: "A tool for checking sales totals and identifying which channel each sale came through.",
    descripcion: "A fictional stationery shop needs to decide how much to invest online and in store. I used Python and SQL to match orders to sales channels, count each sale once and flag uncertain cases.",
    pistaSiguiente: "How to avoid counting sales twice",
    destacado: true,
    tecnologias: ["Python", "SQLite", "HTTP"],
    aportacion: "I decided when to count a sale and when to review it. I defined separate rules for amount and channel conflicts and used AI assistance to implement and test them in Python and SQL.",
    limite: "Both cases use synthetic data. The €40 discrepancy comes from the simulated report. The demo replays results from two local exercises in Python and SQLite.",
    enlaces: [["View SQL queries and tests on GitHub", "https://github.com/lfgcg27/orderlens"]]
  },
  {
    id: "alfred",
    titulo: "Alfred",
    categoria: "Personal assistant",
    pregunta: "It helps me plan, research and learn.",
    resumen: "My personal AI assistant for managing projects, researching topics and learning",
    funcion: "A personal AI assistant to help you stay organised, research and learn.",
    descripcion: "I built Alfred so I could pick up a project without explaining it all over again. I connected Codex to my notes and tools so it can help me track deadlines, prepare reports or pick up where I left off in a Python lesson.",
    pistaSiguiente: "What you can do with Alfred",
    destacado: true,
    tecnologias: ["Codex", "Python", "SQLite", "JavaScript", "n8n"],
    aportacion: "I designed how Alfred retrieves the context for each project, chooses tools and tracks tasks. I defined what it can do on its own and when it needs my approval. I used AI to help build this demo with fictional examples.",
    limite: "The map illustrates the original assistant architecture. The delivery exercise replays Python and SQLite results with a simulated inbox. The quote walkthrough shows recorded local n8n runs with fictional documents. The website runs offline without accessing accounts or running agents."
  }
];
