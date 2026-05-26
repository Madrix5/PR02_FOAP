// Variables globales de control de estado
let currentQuestionIndex = 0;
let answers = [];

/* =========================
   1. INICIALIZACIÓN Y CONTROL DE SESIÓN
========================= */
function init() {
    const savedAnswers = localStorage.getItem('nexus_answers');
    const savedIndex = localStorage.getItem('nexus_index');

    // Comprobar si existe un cuestionario a medias
    if (savedIndex !== null && savedIndex !== "0" && savedAnswers !== null) {
        const wantsToResume = confirm("Tienes un cuestionario a medias. ¿Deseas retomarlo por donde lo dejaste?\n\n(Si seleccionas 'Cancelar', empezarás de cero).");

        if (wantsToResume) {
            answers = JSON.parse(savedAnswers);
            currentQuestionIndex = parseInt(savedIndex, 10);
        } else {
            localStorage.removeItem('nexus_answers');
            localStorage.removeItem('nexus_index');
            answers = [];
            currentQuestionIndex = 0;
        }
    } else {
        answers = [];
        currentQuestionIndex = 0;
    }

    renderQuestion();
    updateButtons();
    updateProgress();
}

/* =========================
   2. RENDERIZADO DE LA PREGUNTA CON BOTONES
========================= */
function renderQuestion() {
    const container = document.getElementById('question-container');
    container.innerHTML = '';

    const q = questions[currentQuestionIndex];
    if (!q) return;

    const div = document.createElement('div');
    div.classList.add('question');

    let html = `<h3>Pregunta ${currentQuestionIndex + 1} de ${questions.length}</h3>`;
    html += `<p style="font-size: 1.2em; font-weight: bold;">${q.text}</p>`;

    // Determinar si ya existe una respuesta previa guardada en el estado local
    const existingAnswer = answers.find(a => a.id === q.id);
    const savedValue = existingAnswer !== undefined ? existingAnswer.answer : null;

    if (q.type === 'options') {
        // Generar botones de bloque para opciones
        html += `<div class="options-container">`;
        q.options.forEach((opt, i) => {
            const isSelected = savedValue === i ? 'selected-btn' : '';
            html += `<button class="option-btn ${isSelected}" data-val="${i}">${opt.text}</button>`;
        });
        html += `</div>`;

    } else if (q.type === 'scale') {
        // Generar botones numéricos para la escala del 1 al 5
        html += `
      <div style="display: flex; justify-content: space-between; font-size: 0.9em; color: #555; margin-top: 15px;">
        <span>1 (Nada parecido a mí)</span>
        <span>5 (Me representa muchísimo)</span>
      </div>
      <div class="scale-container">
    `;
        for (let i = 1; i <= 5; i++) {
            const isSelected = savedValue === i ? 'selected-btn' : '';
            html += `<button class="scale-btn ${isSelected}" data-val="${i}">${i}</button>`;
        }
        html += `</div>`;
    }

    div.innerHTML = html;
    container.appendChild(div);

    // Añadir eventos a los nuevos botones generados
    const answerButtons = div.querySelectorAll('button[data-val]');
    answerButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Remover la clase seleccionada de todos los botones de esta pregunta
            answerButtons.forEach(b => b.classList.remove('selected-btn'));
            // Añadir la clase al botón clicado
            const clickedBtn = e.target;
            clickedBtn.classList.add('selected-btn');

            // Guardar la respuesta
            const value = clickedBtn.getAttribute('data-val');
            saveCurrentAnswer(q.id, value);
        });
    });
}

/* =========================
   3. ALMACENAMIENTO DE RESPUESTAS (PROGRESO)
========================= */
function saveCurrentAnswer(id, value) {
    if (value === null || value === undefined) return;

    const parsedValue = Number(value);
    const existingIndex = answers.findIndex(a => a.id === id);

    if (existingIndex > -1) {
        answers[existingIndex].answer = parsedValue;
    } else {
        answers.push({ id: id, answer: parsedValue });
    }

    localStorage.setItem('nexus_answers', JSON.stringify(answers));
}

/* =========================
   4. CONTROL DE COMPONENTES DE NAVEGACIÓN
========================= */
function updateButtons() {
    document.getElementById('prevBtn').style.display = currentQuestionIndex === 0 ? 'none' : 'inline-block';

    if (currentQuestionIndex === questions.length - 1) {
        document.getElementById('nextBtn').style.display = 'none';
        document.getElementById('finishBtn').style.display = 'inline-block';
    } else {
        document.getElementById('nextBtn').style.display = 'inline-block';
        document.getElementById('finishBtn').style.display = 'none';
    }
}

function updateProgress() {
    const percent = (currentQuestionIndex / questions.length) * 100;
    document.getElementById('bar').style.width = `${percent}%`;
}

/* =========================
   5. EVENTOS DE NAVEGACIÓN Y CONTROL FINAL
========================= */

// Función auxiliar para comprobar si la pregunta actual ha sido respondida
function checkCurrentQuestionAnswered() {
    const q = questions[currentQuestionIndex];
    const existingAnswer = answers.find(a => a.id === q.id);
    return existingAnswer !== undefined && existingAnswer.answer !== null;
}

document.getElementById('nextBtn').addEventListener('click', () => {
    if (!checkCurrentQuestionAnswered()) {
        alert('Por favor, selecciona una respuesta antes de continuar.');
        return;
    }

    currentQuestionIndex++;
    localStorage.setItem('nexus_index', currentQuestionIndex);

    renderQuestion();
    updateButtons();
    updateProgress();
});

document.getElementById('prevBtn').addEventListener('click', () => {
    currentQuestionIndex--;
    localStorage.setItem('nexus_index', currentQuestionIndex);

    renderQuestion();
    updateButtons();
    updateProgress();
});

document.getElementById('finishBtn').addEventListener('click', () => {
    if (!checkCurrentQuestionAnswered()) {
        alert('Por favor, responde la última pregunta antes de finalizar.');
        return;
    }

    document.getElementById('bar').style.width = '100%';

    // Procesamiento del resultado final
    const resultados = calculateScore();

    // 1. Limpiar el progreso temporal de preguntas
    localStorage.removeItem('nexus_answers');
    localStorage.removeItem('nexus_index');

    // 2. Guardar ÚNICAMENTE el resultado final
    localStorage.setItem('nexus_final_result', JSON.stringify(resultados));

    renderFinalResults(resultados);
});

/* =========================
   6. RENDERIZADO DE RESULTADOS FINALES Y GRÁFICA
========================= */
function renderFinalResults(resultados) {
    document.getElementById('question-container').style.display = 'none';
    document.getElementById('nav-buttons').style.display = 'none';
    document.querySelector('.progress').style.display = 'none';

    const resultDiv = document.getElementById('result');

    const isConsistent = resultados.consistencia >= 70;
    const consistencyClass = isConsistent ? 'high-consistency' : 'low-consistency';
    const consistencyText = isConsistent ? 'Alta Coherencia Interna' : 'Posibles contradicciones detectadas';

    let html = `
    <h2 style="color: #2c3e50; text-align: center;">Perfil Core Values Nexus 2026</h2>
    <div class="consistency-badge ${consistencyClass}">
      Índice de Consistencia: ${resultados.consistencia}% (${consistencyText})
    </div>
    
    <div class="result-grid">
      <div>
        <canvas id="radarChart"></canvas>
      </div>
      
      <div style="text-align: left; padding-left: 20px;">
        <img src="img/NTEC_0521_logo completo.png" alt="Core Values Completo" style="max-width: 100%; margin-bottom: 20px; display: block; margin-left: auto; margin-right: auto;">
        <h3 style="border-bottom: 2px solid #3498db; padding-bottom: 10px;">Dimensiones Dominantes</h3>
        <ul style="list-style-type: none; padding: 0;">
          ${Object.entries(resultados.perfil)
            .sort((a, b) => b[1] - a[1])
            .map(([dim, score]) => `
              <li style="margin-bottom: 12px; font-size: 1.1em;">
                <strong>${dim}:</strong> 
                <span style="float: right; color: #2c3e50; font-weight: bold;">${score}/100</span>
              </li>`)
            .join('')}
        </ul>
      </div>
    </div>
    <button onclick="location.reload()" style="margin-top: 40px; background-color: #2c3e50; border: none; padding: 15px; border-radius: 8px; color: white; font-weight: bold; font-size: 1.1em; cursor: pointer; width: 100%;">Realizar Test de Nuevo</button>
  `;

    resultDiv.innerHTML = html;

    // Renderizado dinámico mediante la API de Chart.js
    const ctx = document.getElementById('radarChart').getContext('2d');
    const labels = Object.keys(resultados.perfil);
    const data = Object.values(resultados.perfil);

    new Chart(ctx, {
        type: 'radar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Intensidad de Valores',
                data: data,
                backgroundColor: 'rgba(52, 152, 219, 0.3)',
                borderColor: 'rgba(41, 128, 185, 1)',
                pointBackgroundColor: 'rgba(44, 62, 80, 1)',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: 'rgba(44, 62, 80, 1)',
                borderWidth: 2
            }]
        },
        options: {
            scales: {
                r: {
                    angleLines: { color: 'rgba(0, 0, 0, 0.1)' },
                    grid: { color: 'rgba(0, 0, 0, 0.1)' },
                    pointLabels: { font: { size: 14, weight: 'bold' }, color: '#2c3e50' },
                    suggestedMin: 0,
                    suggestedMax: 100
                }
            },
            plugins: {
                legend: { display: false }
            }
        }
    });
}

// Inicializar la ejecución del script al cargar
init();