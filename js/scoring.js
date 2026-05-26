/* =========================
   CEREBRO DE SCORING MULTIDIMENSIONAL
========================= */

function calculateScore() {
    // 1. Inicializar contadores de Puntos y Máximos posibles
    const rawScores = {
        Libertad: 0, Seguridad: 0, Impacto: 0, Aprendizaje: 0,
        Logro: 0, Reconocimiento: 0, Creatividad: 0, Poder: 0, Conexión: 0
    };

    const maxScores = { ...rawScores };

    let consistencyPenalty = 0;
    let mirrorCount = 0;

    // 2. Procesar todas las respuestas guardadas
    answers.forEach((item) => {
        const q = questions.find(q => q.id === item.id);
        if (!q) return;

        // --- LÓGICA PARA FORMATO A (ESCALA 1-5) ---
        if (q.type === 'scale') {
            if (rawScores[q.dimension] !== undefined) {
                rawScores[q.dimension] += item.answer;
                maxScores[q.dimension] += 5;
            }

            // Validar Preguntas Espejo (Consistencia)
            if (q.isMirror) {
                const principalItem = answers.find(a => a.id === q.refId);
                if (principalItem) {
                    mirrorCount++;
                    const invertedMirror = 6 - item.answer;
                    consistencyPenalty += Math.abs(principalItem.answer - invertedMirror);
                }
            }
        }

        // --- LÓGICA PARA FORMATO B (DECISIÓN +1) ---
        else if (q.type === 'options') {
            const selectedOption = q.options[item.answer];

            if (selectedOption && rawScores[selectedOption.dimension] !== undefined) {
                rawScores[selectedOption.dimension] += 1;
            }

            // Añadimos +1 al máximo posible por cada dimensión ÚNICA en las opciones
            const dimensionesUnicas = new Set(q.options.map(opt => opt.dimension));
            dimensionesUnicas.forEach(dim => {
                if (maxScores[dim] !== undefined) {
                    maxScores[dim] += 1;
                }
            });
        }
    });

    // 3. Normalizar Resultados a Escala 0-100
    const normalizedScores = {};
    for (const dim in rawScores) {
        if (maxScores[dim] > 0) {
            normalizedScores[dim] = Math.round((rawScores[dim] / maxScores[dim]) * 100);
        } else {
            normalizedScores[dim] = 0;
        }
    }

    // 4. Calcular Índice de Consistencia Global (0-100%)
    const maxPenalty = mirrorCount * 4;
    const consistencyIndex = maxPenalty === 0 ? 100 : Math.round(((maxPenalty - consistencyPenalty) / maxPenalty) * 100);

    return {
        perfil: normalizedScores,
        consistencia: consistencyIndex
    };
}