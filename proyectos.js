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
    categoria: "Evaluación de IA",
    pregunta: "¿Qué esconde un empate a 22/24?",
    descripcion: "Quería comprobar si subir el esfuerzo de razonamiento de medio a alto corregía los errores del modelo. Le di las mismas 24 preguntas con ambos ajustes y después repetí la prueba.",
    destacado: true,
    tecnologias: ["Python", "SQLite", "JavaScript"],
    aportacion: "Decidí comparar los errores pregunta a pregunta, repetir la prueba y ampliar la evaluación a pedidos y facturación. Utilicé IA para preparar los casos, desarrollar el código y comprobar los cálculos.",
    limite: "Aquí se muestran dos rondas con las mismas preguntas y los niveles de esfuerzo solicitados en Codex. Hace falta repetir con tareas nuevas para generalizar el resultado.",
    enlaces: [
      ["Abrir Inference Lab", "lab/index.html?v=bi1"],
      ["Caso de inventario y confianza", "lab/lab-1.html"],
      ["Caso de la imprenta", "lab/lab-4.html"],
      ["Examinar las respuestas", "lab/explorar.html?v=bi1#empate"],
      ["Ver código y pruebas", "https://github.com/lfgcg27/inference-lab"]
    ]
  },
  {
    id: "orderlens",
    titulo: "OrderLens",
    categoria: "Automatización y SQL",
    pregunta: "¿Por qué 60 € en ventas aparecen como 100 €?",
    descripcion: "Una papelería ficticia quiere decidir cuánto invertir en su tienda y en la web. Antes de comparar canales, hay que comprobar por qué el informe suma 40 € más de lo vendido.",
    destacado: true,
    tecnologias: ["Python", "SQLite", "HTTP"],
    aportacion: "Definí cuándo contar una venta y cuándo enviarla a revisión. Separé los conflictos de importe de los de canal. Usé IA para implementar y probar estas reglas en Python y SQL.",
    limite: "Ambos casos usan datos ficticios. Los 40 € de diferencia son un error del informe simulado. La demostración usa resultados guardados de dos pruebas locales con Python y SQLite.",
    enlaces: [["Ver código y pruebas", "https://github.com/lfgcg27/orderlens"]]
  },
  {
    id: "alfred",
    titulo: "Alfred",
    categoria: "Asistente personal",
    pregunta: "¿Cuándo debe actuar la IA y cuándo parar?",
    descripcion: "Diseñé un asistente que adapta su forma de trabajar a cada petición. Explora cuándo usa memoria, reparte el trabajo o espera permiso.",
    destacado: true,
    tecnologias: ["Codex", "Python", "SQLite", "JavaScript", "n8n"],
    aportacion: "Definí qué podía hacer el asistente por su cuenta y qué requería mi aprobación. Con ayuda de IA preparé una versión didáctica con ejemplos ficticios y pruebas de recuperación tras fallos.",
    limite: "El mapa explica la arquitectura del asistente original. La prueba del aviso reproduce resultados de Python y SQLite con un buzón simulado. La de presupuestos muestra ejecuciones locales de n8n con documentos ficticios. Esta web funciona sin acceder a cuentas ni ejecutar agentes."
  }
];
