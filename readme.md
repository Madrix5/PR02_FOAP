# Core Values Nexus 2026

**Core Values Nexus 2026** es una aplicación web interactiva diseñada para realizar evaluaciones psicométricas avanzadas. Permite medir las prioridades personales, valores dominantes y la coherencia interna de los usuarios mediante un sistema multidimensional.

---

## 📁 Estructura del Proyecto

El proyecto está construido con HTML, CSS y JavaScript vainilla, sin necesidad de frameworks pesados, asegurando máxima compatibilidad y rendimiento.

* `index.html`: Esqueleto principal de la aplicación y contenedor de la interfaz.
* `css/style.css`: Hojas de estilo que definen la interfaz gráfica, animaciones y diseño responsivo.
* `img/`: Directorio que contiene la identidad visual y los logotipos del sistema.
* `js/`
  * `questions.js`: Base de datos local en formato JSON con la parametrización de cada pregunta, sus dimensiones y enlaces de coherencia.
  * `app.js`: Motor interactivo que gestiona la paginación, persistencia de datos y eventos de la interfaz.
  * `scoring.js`: Núcleo algorítmico encargado de procesar respuestas, normalizar datos y calcular la consistencia interna.

---

## ⚙️ Funcionamiento del Cuestionario

La aplicación no es un formulario lineal, sino una **Máquina de Estados** administrada en el lado del cliente.

1. **Paginación Dinámica:** Las preguntas se inyectan en el DOM de una en una. La variable `currentQuestionIndex` dicta el estado actual del test.
2. **Persistencia de Sesión:** Utiliza la API `localStorage` del navegador. Cada clic en una respuesta se guarda en tiempo real. Si el usuario cierra la pestaña, al volver se le da la opción de retomar el test exactamente donde lo dejó.
3. **Formatos de Pregunta:**
   * [cite_start]**Formato A (Escala Conductual):** Botones numéricos del 1 al 5. Mide la intensidad de un comportamiento [cite: 85-87].
   * **Formato B (Decisión Situacional):** Botones de selección única. [cite_start]Obliga al usuario a priorizar un valor sobre otro [cite: 129-130, 252-253].

---

## 🧮 Motor de Cálculo (Scoring Multidimensional)

El archivo `scoring.js` procesa el array final de respuestas utilizando tres procesos matemáticos principales dictados por la metodología del sistema:

### 1. Puntuación Cruda (Raw Scoring)

Dependiendo del formato de la pregunta, los puntos se acumulan en variables específicas de cada dimensión (Libertad, Seguridad, Impacto, etc.):

* En el **Formato A**, se suma directamente el valor elegido (1 a 5) a la dimensión de la pregunta.
* [cite_start]En el **Formato B**, se otorga **+1 punto de frecuencia** a la dimensión correspondiente a la opción seleccionada [cite: 252-254].

### 2. Normalización de Resultados

[cite_start]Para que dimensiones evaluadas con distinta cantidad de preguntas puedan compararse en el gráfico de radar, el algoritmo estandariza los puntos crudos a una escala del 0 al 100[cite: 334].

Se realiza un seguimiento paralelo de los "puntos máximos posibles" para aplicar la siguiente fórmula:

$$Porcentaje = \left(\frac{Puntos\_Obtenidos}{Puntos\_Maximos}\right) \times 100$$

### 3. Índice de Consistencia Interna (Algoritmo Antifraude)

[cite_start]El sistema incluye preguntas de validación o "Preguntas Espejo" para detectar ambivalencias o respuestas aleatorias [cite: 212-214].

* **Inversión:** Cuando se evalúa una pregunta espejo vinculada a una pregunta principal, se invierte su valor matemático:
  $$Valor\_Invertido = 6 - Respuesta\_Espejo$$
* **Penalización:** Se calcula la diferencia absoluta entre la respuesta original y el espejo invertido:
  $$Penalizacion\_Pregunta = |Respuesta\_Principal - Valor\_Invertido|$$
* **Índice Global:** Se calcula el porcentaje final de fiabilidad restando las penalizaciones al error máximo posible (4 puntos de desviación por par de preguntas):
  $$Indice = \left(\frac{Penalizacion\_Maxima - Penalizacion\_Total}{Penalizacion\_Maxima}\right) \times 100$$

Un Índice de Consistencia $\geq 70\%$ se considera de Alta Coherencia Interna.

---

## 🚀 Despliegue y Ejecución

Al ser un proyecto estático (Frontend puro), no requiere de un servidor backend o base de datos.

1. Clona o descarga el repositorio en tu máquina local.
2. Abre el archivo `index.html` con cualquier navegador web moderno (Chrome, Firefox, Safari, Edge).
3. Asegúrate de tener conexión a Internet activa únicamente en el momento de visualizar los resultados finales, ya que la gráfica requiere cargar la librería `Chart.js` desde un CDN externo.
