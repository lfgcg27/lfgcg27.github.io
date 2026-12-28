// El orden de esta lista determina el del catálogo y de los destacados.
// Para añadir otro caso basta con un id único (letras, cifras y guiones),
// título, categoría, pregunta y descripción. Los demás campos son opcionales.
// Para un nombre largo, usa tituloCorto solo en portada. Escribe una
// pregunta breve. El catálogo y la ficha mostrarán siempre el nombre completo.
// Hazlo visible en portada con destacado: true. Usa repositorio para enlazar el código.
const proyectos = [
  {
    id: "inference-lab",
    titulo: "Inference Lab",
    categoria: "AI evaluation",
    pregunta: "I compare AI answers and check where they go wrong.",
    resumen: "Compare AI models to choose the right one for each task",
    funcion: "A tool for comparing AI models and choosing which one to use for each task.",
    descripcion: "I check each model’s answers against verified solutions to see where it makes mistakes and when a person should review its work.",
    pistaSiguiente: "Compare AI models",
    destacado: true,
    tecnologias: ["Python", "SQLite", "JavaScript"],
    aportacion: "I chose to compare errors question by question, repeat the test and extend it to orders and billing. I used AI assistance to prepare the cases, develop the code and verify the calculations.",
    limite: "These two runs reuse the same questions at the effort settings requested in Codex. Fresh tasks are needed to see whether the result generalises.",
    repositorio: "https://github.com/lfgcg27/inference-lab"
  },
  {
    id: "orderlens",
    titulo: "OrderLens",
    categoria: "Automation and SQL",
    pregunta: "I find duplicate sales when joining records.",
    resumen: "Check sales and channels without counting orders twice",
    funcion: "A tool for checking sales by channel without counting any order twice.",
    descripcion: "I use Python and SQL to identify online and in-store sales and flag orders that need review before deciding where to invest.",
    pistaSiguiente: "How to avoid counting sales twice",
    destacado: true,
    tecnologias: ["Python", "SQLite", "HTTP"],
    aportacion: "I decided when to count a sale and when to review it. I defined separate rules for amount and channel conflicts and used AI assistance to implement and test them in Python and SQL.",
    limite: "Both cases use synthetic data. The €40 discrepancy comes from the simulated report. The demo replays results from two local exercises in Python and SQLite.",
    repositorio: "https://github.com/lfgcg27/orderlens"
  },
  {
    id: "alfred",
    titulo: "Alfred",
    categoria: "Personal assistant",
    pregunta: "It helps me plan, research and learn.",
    resumen: "My personal AI assistant for managing projects, researching topics and learning",
    funcion: "My personal AI assistant for managing projects, researching topics and learning.",
    descripcion: "I connected Codex to my notes and tools so I can pick up each project where I left off. I defined what Alfred can do on its own and when it needs my approval.",
    pistaSiguiente: "What you can do with Alfred",
    destacado: true,
    tecnologias: ["Codex", "Python", "SQLite", "JavaScript", "n8n"],
    aportacion: "I designed how Alfred retrieves the context for each project, chooses tools and tracks tasks. I defined what it can do on its own and when it needs my approval. I used AI to help build this demo with fictional examples.",
    limite: "The map illustrates the original assistant architecture. The delivery exercise replays Python and SQLite results with a simulated inbox. The quote walkthrough shows recorded local n8n runs with fictional documents. The website runs offline without accessing accounts or running agents."
  }
];
