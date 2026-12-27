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
    pregunta: "Comparo respuestas de IA y localizo sus errores.",
    resumen: "Comparo errores de IA con soluciones verificadas",
    funcion: "Una herramienta para comparar respuestas de IA y descubrir en qué se equivoca cada modelo.",
    descripcion: "Quería saber si pedirle a un modelo que razonara más evitaba errores. Le hice las mismas preguntas con dos niveles de razonamiento, comprobé cada respuesta con Python y repetí la prueba. También probé qué ocurre al tramitar pedidos y revisar facturas.",
    pistaSiguiente: "Comparar errores de IA",
    destacado: true,
    tecnologias: ["Python", "SQLite", "JavaScript"],
    aportacion: "Decidí comparar los errores pregunta a pregunta, repetir la prueba y ampliar la evaluación a pedidos y facturación. Utilicé IA para preparar los casos, desarrollar el código y comprobar los cálculos.",
    limite: "Aquí se muestran dos rondas con las mismas preguntas y los niveles de esfuerzo solicitados en Codex. Hace falta repetir con tareas nuevas para generalizar el resultado.",
    enlaces: [
      ["Probar la demo · 3 pasos", "lab/index.html?desde=ficha&v=pasos-2712-1#ejemplo"],
      ["Inventario · Cuándo revisar una respuesta de IA", "lab/lab-1.html?desde=ficha&v=pasos-2712-1"],
      ["Imprenta · Cómo planificar pedidos nuevos", "lab/lab-4.html?desde=ficha&v=pasos-2712-1"],
      ["Ver el código de evaluación y las pruebas en GitHub", "https://github.com/lfgcg27/inference-lab"]
    ]
  },
  {
    id: "orderlens",
    titulo: "OrderLens",
    categoria: "Automatización y SQL",
    pregunta: "Detecto ventas duplicadas al cruzar datos.",
    resumen: "Compruebo ventas y canales sin duplicar pedidos",
    funcion: "Una herramienta para comprobar cuánto se ha vendido y por qué canal.",
    descripcion: "Una papelería ficticia quiere decidir cuánto invertir en la web y en la tienda. Usé Python y SQL para contrastar sus pedidos con los registros de cada canal, contar cada venta una vez y señalar los casos dudosos.",
    pistaSiguiente: "Cómo evitar ventas duplicadas",
    destacado: true,
    tecnologias: ["Python", "SQLite", "HTTP"],
    aportacion: "Definí cuándo contar una venta y cuándo enviarla a revisión. Separé los conflictos de importe de los de canal. Usé IA para implementar y probar estas reglas en Python y SQL.",
    limite: "Ambos casos usan datos ficticios. Los 40 € de diferencia son un error del informe simulado. La demostración usa resultados guardados de dos pruebas locales con Python y SQLite.",
    enlaces: [["Ver consultas SQL y pruebas en GitHub", "https://github.com/lfgcg27/orderlens"]]
  },
  {
    id: "alfred",
    titulo: "Alfred",
    categoria: "Asistente personal",
    pregunta: "Me ayuda a organizarme, investigar y aprender.",
    resumen: "Mi asistente personal con IA para organizar proyectos, investigar y aprender",
    funcion: "Un asistente personal con IA para organizarte, investigar y aprender.",
    descripcion: "Creé Alfred para poder retomar un proyecto sin explicarlo todo de nuevo. Conecté Codex con mis notas y herramientas para que me ayude a revisar plazos, preparar informes o seguir con la última lección de Python.",
    pistaSiguiente: "Qué puedes hacer con Alfred",
    destacado: true,
    tecnologias: ["Codex", "Python", "SQLite", "JavaScript", "n8n"],
    aportacion: "Diseñé cómo Alfred recupera el contexto de cada proyecto, elige las herramientas y lleva el seguimiento de las tareas. Definí qué puede hacer por su cuenta y cuándo debe pedirme permiso. Con ayuda de IA preparé esta demostración con ejemplos ficticios.",
    limite: "El mapa explica la arquitectura del asistente original. La prueba del aviso reproduce resultados de Python y SQLite con un buzón simulado. La de presupuestos muestra ejecuciones locales de n8n con documentos ficticios. Esta web funciona sin acceder a cuentas ni ejecutar agentes."
  }
];
