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
    categoria: "Evaluación de IA",
    pregunta: "Comparo respuestas de IA y localizo sus errores.",
    resumen: "Comparo errores de IA con soluciones verificadas",
    funcion: "Dos ajustes de IA acertaron 22 de 24 preguntas. Sus errores fueron distintos.",
    descripcion: "Comparé dos niveles de razonamiento del mismo modelo y comprobé cada respuesta con Python. Después evalué pedidos y facturas.",
    pistaSiguiente: "Comparar errores de IA",
    destacado: true,
    tecnologias: ["Python", "SQLite", "JavaScript"],
    aportacion: "Decidí comparar los errores pregunta a pregunta, repetir la prueba y ampliar la evaluación a pedidos y facturación. Utilicé IA para preparar los casos, desarrollar el código y comprobar los cálculos.",
    limite: "Aquí se muestran dos rondas con las mismas preguntas y los niveles de esfuerzo solicitados en Codex. Hace falta repetir con tareas nuevas para generalizar el resultado.",
    repositorio: "https://github.com/lfgcg27/inference-lab"
  },
  {
    id: "orderlens",
    titulo: "OrderLens",
    categoria: "Automatización y SQL",
    pregunta: "Detecto ventas duplicadas al cruzar datos.",
    resumen: "Compruebo ventas y canales sin duplicar pedidos",
    funcion: "¿Por qué aparecen 100 € en ventas si solo se vendieron 60 €?",
    descripcion: "Usé Python y SQL para contar cada pedido una vez y detectar qué ventas seguían sin un canal claro. Los datos son de una papelería ficticia.",
    pistaSiguiente: "Cómo evitar ventas duplicadas",
    destacado: true,
    tecnologias: ["Python", "SQLite", "HTTP"],
    aportacion: "Definí cuándo contar una venta y cuándo enviarla a revisión. Separé los conflictos de importe de los de canal. Usé IA para implementar y probar estas reglas en Python y SQL.",
    limite: "Ambos casos usan datos ficticios. Los 40 € de diferencia son un error del informe simulado. La demostración usa resultados guardados de dos pruebas locales con Python y SQLite.",
    repositorio: "https://github.com/lfgcg27/orderlens"
  },
  {
    id: "alfred",
    titulo: "Alfred",
    categoria: "Asistente personal",
    pregunta: "Me ayuda a organizarme, investigar y aprender.",
    resumen: "Mi asistente personal con IA para organizar proyectos, investigar y aprender",
    funcion: "Un asistente que recuerda dónde dejé cada proyecto.",
    descripcion: "Conecté mis notas y herramientas con Codex y definí qué puede hacer Alfred por su cuenta y cuándo necesita mi permiso.",
    pistaSiguiente: "Qué puedes hacer con Alfred",
    destacado: true,
    tecnologias: ["Codex", "Python", "SQLite", "JavaScript", "n8n"],
    aportacion: "Diseñé cómo Alfred recupera el contexto de cada proyecto, elige las herramientas y lleva el seguimiento de las tareas. Definí qué puede hacer por su cuenta y cuándo debe pedirme permiso. Con ayuda de IA preparé esta demostración con ejemplos ficticios.",
    limite: "El mapa explica la arquitectura del asistente original. La prueba del aviso reproduce resultados de Python y SQLite con un buzón simulado. La de presupuestos muestra ejecuciones locales de n8n con documentos ficticios. Esta web funciona sin acceder a cuentas ni ejecutar agentes."
  }
];
