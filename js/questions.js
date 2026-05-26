const questions = [
    // FASE 1: PRIORIDADES PERSONALES
    {
        id: 1,
        text: '¿Qué suele darte mayor satisfacción?',
        type: 'options',
        isMirror: false,
        options: [
            { text: 'Sentirme libre', dimension: 'Libertad' },
            { text: 'Sentirme seguro', dimension: 'Seguridad' },
            { text: 'Sentir que impacto positivamente', dimension: 'Impacto' },
            { text: 'Seguir creciendo constantemente', dimension: 'Aprendizaje' }
        ]
    },
    {
        id: 2,
        text: 'Me resulta natural tomar la iniciativa en proyectos complejos aunque no tenga todas las respuestas.',
        type: 'scale',
        dimension: 'Logro',
        isMirror: false
    },
    {
        id: 3,
        text: '¿Qué te frustraría más perder?',
        type: 'options',
        isMirror: false,
        options: [
            { text: 'Libertad', dimension: 'Libertad' },
            { text: 'Estabilidad', dimension: 'Seguridad' },
            { text: 'Reconocimiento', dimension: 'Reconocimiento' },
            { text: 'Propósito personal', dimension: 'Impacto' }
        ]
    },
    {
        id: 4,
        text: '¿Qué describe mejor tu impulso principal?',
        type: 'options',
        isMirror: false,
        options: [
            { text: 'Explorar posibilidades', dimension: 'Creatividad' },
            { text: 'Construir seguridad', dimension: 'Seguridad' },
            { text: 'Lograr resultados importantes', dimension: 'Logro' },
            { text: 'Generar significado', dimension: 'Impacto' }
        ]
    },
    {
        id: 5,
        text: 'Priorizo mantener el control sobre los procesos antes que delegar para ganar velocidad.',
        type: 'scale',
        dimension: 'Poder',
        isMirror: false
    },
    {
        id: 6,
        text: '¿Qué describe mejor tu motivación profunda?',
        type: 'options',
        isMirror: false,
        options: [
            { text: 'Autonomía', dimension: 'Libertad' },
            { text: 'Estabilidad', dimension: 'Seguridad' },
            { text: 'Evolución', dimension: 'Aprendizaje' },
            { text: 'Impacto', dimension: 'Impacto' }
        ]
    },

    // FASE 2: SEGURIDAD VS. LIBERTAD
    {
        id: 7,
        text: 'Si tuvieras que elegir:',
        type: 'options',
        isMirror: false,
        options: [
            { text: 'Libertad total con incertidumbre', dimension: 'Libertad' },
            { text: 'Seguridad con menos libertad', dimension: 'Seguridad' },
            { text: 'Equilibrio entre ambas', dimension: 'Seguridad' },
            { text: 'Depende del propósito', dimension: 'Impacto' }
        ]
    },
    {
        id: 8,
        text: 'Me siento profundamente incómodo si no tengo una estructura clara de ahorro o previsión financiera.',
        type: 'scale',
        dimension: 'Seguridad',
        isMirror: false
    },
    {
        id: 9,
        text: 'Cuando existe incertidumbre:',
        type: 'options',
        isMirror: false,
        options: [
            { text: 'Me deprime / Me estimula', dimension: 'Libertad' },
            { text: 'Me adapto parcialmente', dimension: 'Aprendizaje' },
            { text: 'Necesito estabilidad rápidamente', dimension: 'Seguridad' },
            { text: 'Me genera mucho desgaste', dimension: 'Seguridad' }
        ]
    },
    {
        id: 10,
        text: '¿Qué suele impulsarte más?',
        type: 'options',
        isMirror: false,
        options: [
            { text: 'Independencia', dimension: 'Libertad' },
            { text: 'Previsibilidad', dimension: 'Seguridad' },
            { text: 'Exploración', dimension: 'Creatividad' },
            { text: 'Protección emocional', dimension: 'Seguridad' }
        ]
    },
    {
        id: 11,
        text: 'Puedo trabajar bajo mucha supervisión y control externo siempre que los beneficios económicos sean excelentes.',
        type: 'scale',
        dimension: 'Seguridad',
        isMirror: false
    },
    {
        id: 12,
        text: '¿Qué entorno prefieres?',
        type: 'options',
        isMirror: false,
        options: [
            { text: 'Flexible y abierto', dimension: 'Libertad' },
            { text: 'Estable y seguro', dimension: 'Seguridad' },
            { text: 'Dinámico y cambiante', dimension: 'Aprendizaje' },
            { text: 'Predecible y ordenado', dimension: 'Seguridad' }
        ]
    },

    // FASE 3: RECONOCIMIENTO Y LOGRO
    {
        id: 13,
        text: 'Cuando logras algo importante:',
        type: 'options',
        isMirror: false,
        options: [
            { text: 'Valoro satisfacción personal', dimension: 'Logro' },
            { text: 'Disfruto reconocimiento externo', dimension: 'Reconocimiento' },
            { text: 'Pienso en el siguiente reto', dimension: 'Logro' },
            { text: 'Valoro impacto generado', dimension: 'Impacto' }
        ]
    },
    {
        id: 14,
        text: 'Es vital para mi satisfacción que mis círculos profesionales reconozcan mi estatus y trayectoria.',
        type: 'scale',
        dimension: 'Reconocimiento',
        isMirror: false
    },
    {
        id: 15,
        text: '¿Qué suele motivarte más?',
        type: 'options',
        isMirror: false,
        options: [
            { text: 'Superarme', dimension: 'Logro' },
            { text: 'Ser valorado', dimension: 'Reconocimiento' },
            { text: 'Construir algo importante', dimension: 'Impacto' },
            { text: 'Aprender continuamente', dimension: 'Aprendizaje' }
        ]
    },
    {
        id: 16,
        text: 'Cuando tu esfuerzo pasa desapercibido:',
        type: 'options',
        isMirror: false,
        options: [
            { text: 'No me afecta demasiado', dimension: 'Logro' },
            { text: 'Me afecta parcialmente', dimension: 'Reconocimiento' },
            { text: 'Depende del contexto', dimension: 'Reconocimiento' },
            { text: 'Pierdo bastante motivación', dimension: 'Reconocimiento' }
        ]
    },
    {
        id: 17,
        text: 'Busco activamente proyectos que desafíen mis capacidades actuales, aunque impliquen riesgos significativos.',
        type: 'scale',
        dimension: 'Logro',
        isMirror: false
    },
    {
        id: 18,
        text: '¿Qué describe mejor tu relación con el éxito?',
        type: 'options',
        isMirror: false,
        options: [
            { text: 'Personal', dimension: 'Logro' },
            { text: 'Social', dimension: 'Reconocimiento' },
            { text: 'Transformadora', dimension: 'Impacto' },
            { text: 'Intelectual', dimension: 'Aprendizaje' }
        ]
    },

    // FASE 4: CREATIVIDAD E INTELECTO
    {
        id: 19,
        text: 'Cuando exploras ideas nuevas:',
        type: 'options',
        isMirror: false,
        options: [
            { text: 'Me energiza muchísimo', dimension: 'Creatividad' },
            { text: 'Depende de utilidad práctica', dimension: 'Logro' },
            { text: 'Prefiero estabilidad conceptual', dimension: 'Seguridad' },
            { text: 'Necesito entender profundamente', dimension: 'Aprendizaje' }
        ]
    },
    {
        id: 20,
        text: 'Me resulta fácil romper con una tradición o norma establecida si veo una forma más creativa de actuar.',
        type: 'scale',
        dimension: 'Creatividad',
        isMirror: false
    },
    {
        id: 21,
        text: '¿Qué suele aburrirte más?',
        type: 'options',
        isMirror: false,
        options: [
            { text: 'Rutina excesiva', dimension: 'Libertad' },
            { text: 'Falta de propósito', dimension: 'Impacto' },
            { text: 'Entornos rígidos', dimension: 'Creatividad' },
            { text: 'Falta de aprendizaje', dimension: 'Aprendizaje' }
        ]
    },
    {
        id: 22,
        text: '¿Qué describe mejor tu mente?',
        type: 'options',
        isMirror: false,
        options: [
            { text: 'Exploradora', dimension: 'Libertad' },
            { text: 'Creativa', dimension: 'Creatividad' },
            { text: 'Analítica', dimension: 'Aprendizaje' },
            { text: 'Visionaria', dimension: 'Impacto' }
        ]
    },

    // FASE 5 Y 7: PROPÓSITO Y ESCENARIOS
    {
        id: 23,
        text: 'Para sentirte realizado necesitas:',
        type: 'options',
        isMirror: false,
        options: [
            { text: 'Crecer personalmente', dimension: 'Aprendizaje' },
            { text: 'Impactar positivamente', dimension: 'Impacto' },
            { text: 'Construir estabilidad', dimension: 'Seguridad' },
            { text: 'Dejar huella significativa', dimension: 'Impacto' }
        ]
    },
    {
        id: 24,
        text: 'Siento una necesidad profunda de que mi trabajo diario contribuya a mejorar la vida de otros.',
        type: 'scale',
        dimension: 'Impacto',
        isMirror: false
    },
    {
        id: 25,
        text: 'Cuando algo no tiene significado para ti:',
        type: 'options',
        isMirror: false,
        options: [
            { text: 'Pierdo interés rápidamente', dimension: 'Impacto' },
            { text: 'Mantengo disciplina igualmente', dimension: 'Logro' },
            { text: 'Depende del beneficio obtenido', dimension: 'Seguridad' },
            { text: 'Intento encontrar propósito interno', dimension: 'Impacto' }
        ]
    },
    {
        id: 26,
        text: '¿Qué suele mover más tus decisiones?',
        type: 'options',
        isMirror: false,
        options: [
            { text: 'Impacto', dimension: 'Impacto' },
            { text: 'Aprendizaje', dimension: 'Aprendizaje' },
            { text: 'Seguridad', dimension: 'Seguridad' },
            { text: 'Libertad', dimension: 'Libertad' }
        ]
    },

    // FASE 6: VÍNCULOS Y RELACIONES
    {
        id: 27,
        text: '¿Qué valoras más en las relaciones?',
        type: 'options',
        isMirror: false,
        options: [
            { text: 'Conexión auténtica', dimension: 'Conexión' },
            { text: 'Lealtad', dimension: 'Seguridad' },
            { text: 'Libertad individual', dimension: 'Libertad' },
            { text: 'Crecimiento mutuo', dimension: 'Conexión' }
        ]
    },
    {
        id: 28,
        text: 'Mi bienestar depende directamente de la calidad y profundidad de mis vínculos interpersonales en el trabajo.',
        type: 'scale',
        dimension: 'Conexión',
        isMirror: false
    },
    {
        id: 29,
        text: 'Cuando te sientes desconectado socialmente:',
        type: 'options',
        isMirror: false,
        options: [
            { text: 'No me afecta demasiado', dimension: 'Libertad' },
            { text: 'Me afecta parcialmente', dimension: 'Conexión' },
            { text: 'Depende del momento', dimension: 'Conexión' },
            { text: 'Me desgasta emocionalmente', dimension: 'Conexión' }
        ]
    },
    {
        id: 30,
        text: '¿Qué describe mejor tus vínculos ideales?',
        type: 'options',
        isMirror: false,
        options: [
            { text: 'Profundos y auténticos', dimension: 'Conexión' },
            { text: 'Estables y seguros', dimension: 'Seguridad' },
            { text: 'Libres y flexibles', dimension: 'Libertad' },
            { text: 'Inspiradores y evolutivos', dimension: 'Conexión' }
        ]
    },

    // FASE 8: PREGUNTAS ESPEJO (CONTROL DE COHERENCIA)
    {
        id: 31,
        text: 'Necesito sentir autonomía para estar plenamente realizado.',
        type: 'scale',
        dimension: 'Libertad',
        isMirror: false
    },
    {
        id: 32,
        text: 'Prefiero estabilidad aunque limite parte de mi libertad.',
        type: 'scale',
        dimension: 'Seguridad',
        isMirror: true,
        refId: 31
    },
    {
        id: 33,
        text: 'Aprender y evolucionar constantemente es esencial para mí.',
        type: 'scale',
        dimension: 'Aprendizaje',
        isMirror: false
    },
    {
        id: 34,
        text: 'Prefiero mantenerme dentro de lo conocido y seguro.',
        type: 'scale',
        dimension: 'Seguridad',
        isMirror: true,
        refId: 33
    },
    {
        id: 35,
        text: 'Necesito sentir que lo que hago tiene un significado profundo.',
        type: 'scale',
        dimension: 'Impacto',
        isMirror: false
    },
    {
        id: 36,
        text: 'Mientras exista estabilidad, el propósito no es tan importante.',
        type: 'scale',
        dimension: 'Seguridad',
        isMirror: true,
        refId: 35
    },
    {
        id: 37,
        text: 'Valoro mucho sentirme reconocido y admirado.',
        type: 'scale',
        dimension: 'Reconocimiento',
        isMirror: false
    },
    {
        id: 38,
        text: 'La validación externa apenas influye en mis decisiones.',
        type: 'scale',
        dimension: 'Reconocimiento',
        isMirror: true,
        refId: 37
    },
    {
        id: 39,
        text: 'La estabilidad emocional y material es fundamental para mí.',
        type: 'scale',
        dimension: 'Seguridad',
        isMirror: false
    },
    {
        id: 40,
        text: 'Puedo tolerar mucha incertidumbre si existe crecimiento o libertad.',
        type: 'scale',
        dimension: 'Libertad',
        isMirror: true,
        refId: 39
    },
    {
        id: 41,
        text: 'Necesito sentir que contribuyo positivamente a algo importante.',
        type: 'scale',
        dimension: 'Impacto',
        isMirror: false
    },
    {
        id: 42,
        text: 'Mi prioridad principal suele ser el beneficio personal inmediato.',
        type: 'scale',
        dimension: 'Logro',
        isMirror: true,
        refId: 41
    }
];