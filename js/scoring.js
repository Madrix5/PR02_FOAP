/* =========================
   CEREBRO DE SCORING MULTIDIMENSIONAL
========================= */

function calculateScore() {
    // 1. Inicializar contadores de Puntos y Máximos posibles
    const rawScores = {
        Libertad: 0, Seguridad: 0, Impacto: 0, Aprendizaje: 0,
        Logro: 0, Reconocimiento: 0, Creatividad: 0, Poder: 0, Conexión: 0
    };

    const maxScores = { ...rawScores }; // Copia para saber el 100% de cada barra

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
                maxScores[q.dimension] += 5; // El máximo que se puede sacar aquí es 5
            }

            // Validar Preguntas Espejo (Consistencia)
            if (q.isMirror) {
                const principalItem = answers.find(a => a.id === q.refId);
                if (principalItem) {
                    mirrorCount++;
                    // Inversión matemática: 1->5, 2->4, 3->3, 4->2, 5->1
                    const invertedMirror = 6 - item.answer;
                    // Se suma la penalización si hay diferencia (0 es perfecto)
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

            // Sumamos 1 al máximo posible de todas las dimensiones que aparecían como opción
            q.options.forEach(opt => {
                if (maxScores[opt.dimension] !== undefined) {
                    maxScores[opt.dimension] += 1;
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
    // La máxima penalización posible por pregunta es 4 (ej. marcar 5 en principal y 5 en espejo invertido)
    const maxPenalty = mirrorCount * 4;
    const consistencyIndex = maxPenalty === 0 ? 100 : Math.round(((maxPenalty - consistencyPenalty) / maxPenalty) * 100);

    // Devolvemos un objeto con toda la información procesada
    return {
        perfil: normalizedScores,
        consistencia: consistencyIndex
    };
}