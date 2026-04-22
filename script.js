/**
 * Calculadora de Ecuación de Segundo Grado
 * Resuelve ecuaciones de la forma: ax² + bx + c = 0
 */

function resolverEcuacion() {
    // Obtener los valores de los coeficientes
    const a = parseFloat(document.getElementById('a').value);
    const b = parseFloat(document.getElementById('b').value);
    const c = parseFloat(document.getElementById('c').value);
    const resultDiv = document.getElementById('result');

    // Validar que se ingresaron números
    if (isNaN(a) || isNaN(b) || isNaN(c)) {
        resultDiv.className = 'error';
        resultDiv.innerHTML = `
            <h3>Error</h3>
            <p>Por favor, ingresa valores numéricos válidos para todos los coeficientes.</p>
        `;
        return;
    }

    // Verificar que 'a' no sea cero (no sería ecuación de segundo grado)
    if (a === 0) {
        resultDiv.className = 'error';
        resultDiv.innerHTML = `
            <h3>Error</h3>
            <p>El coeficiente <strong>a</strong> no puede ser cero.</p>
            <p>Si a = 0, la ecuación se convierte en lineal: ${b}x + ${c} = 0</p>
        `;
        return;
    }

    // Calcular el discriminante (b² - 4ac)
    const discriminante = b * b - 4 * a * c;

    // Formatear la ecuación con los valores ingresados
    const ecuacionFormateada = formatearEcuacion(a, b, c);

    // Mostrar información del discriminante
    let discriminanteInfo = `Discriminante (Δ) = b² - 4ac = ${b}² - 4(${a})(${c}) = ${discriminante}`;

    if (discriminante > 0) {
        // Dos raíces reales diferentes
        const x1 = (-b + Math.sqrt(discriminante)) / (2 * a);
        const x2 = (-b - Math.sqrt(discriminante)) / (2 * a);

        resultDiv.className = 'success';
        resultDiv.innerHTML = `
            <h3> Dos raíces reales diferentes</h3>
            <p><strong>Ecuación con valores:</strong></p>
            <div class="formula">$$${ecuacionFormateada} = 0$$</div>
            <p>${discriminanteInfo}</p>
            <p><strong>Fórmula aplicada:</strong></p>
            <div class="formula">$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$</div>
            <p><strong>Sustituyendo valores:</strong></p>
            <div class="formula">$$x = \\frac{-(${b}) \\pm \\sqrt{${b}^2 - 4(${a})(${c})}}{2(${a})}$$</div>
            <div class="formula">$$x = \\frac{${-b} \\pm \\sqrt{${discriminante}}}{${2 * a}}$$</div>
            <p><strong>Resultados:</strong></p>
            <p class="root">x₁ = ${formatearNumero(x1)}</p>
            <p class="root">x₂ = ${formatearNumero(x2)}</p>
            <p><strong>Verificación:</strong></p>
            <p>${a}(${formatearNumero(x1)})² + ${b}(${formatearNumero(x1)}) + ${c} = ${formatearNumero(a * x1 * x1 + b * x1 + c)}</p>
        `;
    } else if (discriminante === 0) {
        // Una raíz real doble
        const x = -b / (2 * a);

        resultDiv.className = 'info';
        resultDiv.innerHTML = `
            <h3> Una raíz real doble</h3>
            <p><strong>Ecuación con valores:</strong></p>
            <div class="formula">$$${ecuacionFormateada} = 0$$</div>
            <p>${discriminanteInfo}</p>
            <p><strong>Fórmula aplicada:</strong></p>
            <div class="formula">$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$</div>
            <p><strong>Sustituyendo valores:</strong></p>
            <div class="formula">$$x = \\frac{-(${b}) \\pm \\sqrt{${b}^2 - 4(${a})(${c})}}{2(${a})}$$</div>
            <div class="formula">$$x = \\frac{${-b} \\pm \\sqrt{0}}{${2 * a}} = ${formatearNumero(x)}$$</div>
            <p><strong>Resultado:</strong></p>
            <p class="root">x = ${formatearNumero(x)}</p>
        `;
    } else {
        // Discriminante negativo - no hay solución real (raíz negativa)
        resultDiv.className = 'error';
        resultDiv.innerHTML = `
            <h3> No se puede resolver</h3>
            <p><strong>Ecuación con valores:</strong></p>
            <div class="formula">$$${ecuacionFormateada} = 0$$</div>
            <p>${discriminanteInfo}</p>
            <p>El discriminante es <strong>negativo (Δ = ${discriminante})</strong></p>
            <p>Al calcular la raíz: <strong>√${discriminante}</strong></p>
            <p> <strong>No se puede resolver porque no existen raíces de números negativos en los números reales.</strong></p>
            <p>Para resolver se necesitaría usar números complejos.</p>
        `;
        return;
    }

    // Renderizar fórmulas matemáticas con MathJax
    if (window.MathJax && window.MathJax.typesetPromise) {
        MathJax.typesetPromise();
    }
}

/**
 * Función para formatear números de manera legible
 * @param {number} num - Número a formatear
 * @returns {string} Número formateado
 */
function formatearNumero(num) {
    if (Number.isInteger(num)) {
        return num.toString();
    }
    return num.toFixed(4).replace(/\.?0+$/, '');
}

/**
 * Función para formatear la ecuación con los valores ingresados
 * @param {number} a - Coeficiente a
 * @param {number} b - Coeficiente b
 * @param {number} c - Coeficiente c
 * @returns {string} Ecuación formateada en formato LaTeX
 */
function formatearEcuacion(a, b, c) {
    let terminoA = a === 1 ? 'x^2' : (a === -1 ? '-x^2' : `${a}x^2`);
    let terminoB = b === 1 ? '+ x' : (b === -1 ? '- x' : (b >= 0 ? `+ ${b}x` : `- ${Math.abs(b)}x`));
    let terminoC = c >= 0 ? `+ ${c}` : `- ${Math.abs(c)}`;
    
    return `${terminoA} ${terminoB} ${terminoC}`;
}

// Permitir calcular con la tecla Enter
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        resolverEcuacion();
    }
});