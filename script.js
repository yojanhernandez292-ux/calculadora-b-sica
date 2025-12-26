const display = document.getElementById('display');
const errorElement = document.getElementById('error');

// Lista de 50+ comentarios graciosos
const comentarios = [
    'Tengo cara de científico pero no de matemático',
    'Según mis cálculos... nah, me inventé eso',
    'La respuesta es 42, siempre es 42',
    'Ni yo me creo este resultado',
    '¿En serio esperabas que supiera?',
    'Mejor usa los dedos para contar',
    'Eso es más difícil que entender a mi ex',
    'Mi cerebro dijo: error 404',
    'Creo que me faltó café hoy',
    'La matemática y yo no nos llevamos',
    'Eso parece importante pero no sé',
    'Le pregunté a Siri y también se equivocó',
    'Hice lo mejor que pude... que fue poco',
    'Tengo un título de Harvard (mentira)',
    'Confía en mí, soy ingeniero (no)',
    'Eso es claramente un número... creo',
    'Mi calculadora interior está en mantenimiento',
    '¿Puedo pasarte con mi supervisor? (soy yo mismo)',
    'Hice la fórmula del amor y salió esto',
    'Seguro es correcto... un 10% seguro',
    'Tengo más dudas que respuestas',
    'Eso fue más random que mi vida',
    'Creo que multipliqué donde debía sumar... o al revés',
    'Mi perro hizo estos cálculos',
    'Usé matemática cuántica (mentira)',
    'La respuesta estaba en el corazón, no en la mente',
    'Lo calculé con los ojos cerrados',
    'Ese número se ve bonito, quedémonos con ese',
    'Tengo cara de saber pero no sé',
    'Creo que necesito volver a la escuela',
    'Hice magia, no matemática',
    'Ese es el número de la suerte... de alguien',
    'La calculadora está teniendo un día',
    'Me equivoqué a propósito para ver si notas',
    'Estoy 100% seguro que está 50% mal',
    '¿Qué dice Google? Ah, no tengo internet',
    'Mi abuela lo haría mejor',
    'Eso es más falso que mi sonrisa en lunes',
    'Tengo la inteligencia de una piedra hoy',
    'La respuesta correcta está en otra calculadora',
    'Hice un hechizo y salió esto',
    'Confía, soy casi un genio (casi)',
    'Me guié por las estrellas... y me perdí',
    'Eso es lo que quiero que sea, no lo que es',
    'Mi instinto me dijo este número',
    'Tengo cara de que sé pero tengo cara nomas',
    'Le erré por poco... o por mucho',
    'Usé matemática de otro universo',
    'La respuesta es sí... ¿o era no?',
    'Hice lo que pude con lo que tengo (que es poco)',
    'Tengo un doctorado en inventar números',
    'Ese número tiene buena vibra',
    'Seguro así funciona en Marte',
    'Mi lógica interna está de vacaciones',
    'Parece correcto si miras con un ojo cerrado',
    'Tengo tanta certeza como un horóscopo',
    'La verdad es que tiré un dado',
    'Creí que era más fácil',
    'Mejor pregúntale a ChatGPT',
    'Estoy seguro como el clima de mañana'
];

function getRandomComentario() {
    return comentarios[Math.floor(Math.random() * comentarios.length)];
}

function appendToDisplay(value) {
    errorElement.textContent = '';
    display.value += value;
    // 5% de probabilidad de bug random al escribir
    if (Math.random() < 0.05) {
        const bugActions = [
            () => display.value += '🤔',
            () => display.value += Math.floor(Math.random() * 10),
            () => display.value = display.value.slice(0, -1) + '?',
            () => errorElement.textContent = '¿Estás seguro de ese número?',
            () => { 
                display.value = display.value.split('').reverse().join('');
                setTimeout(() => {
                    display.value = display.value.split('').reverse().join('');
                }, 200);
            }
        ];
        bugActions[Math.floor(Math.random() * bugActions.length)]();
    }
}

function clearDisplay() {
    display.value = '';
    errorElement.textContent = '';
    // 10% de probabilidad de comentario al limpiar
    if (Math.random() < 0.1) {
        errorElement.textContent = 'Ahora sí, borré todo... creo';
    }
}

function deleteLast() {
    if (display.value.length > 0) {
        display.value = display.value.slice(0, -1);
        // 15% de probabilidad de borrar más de lo debido
        if (Math.random() < 0.15 && display.value.length > 1) {
            display.value = display.value.slice(0, -1);
            errorElement.textContent = 'Ups, me pasé un poco';
        }
    } else {
        errorElement.textContent = 'No hay nada que borrar, genio';
    }
}

function calculate() {
    try {
        if (!display.value.trim()) {
            errorElement.textContent = '¿Y qué quieres que calcule, wey? Estoy viendo puro aire';
            return;
        }

        let expression = display.value.replace(/×/g, '*').replace(/÷/g, '/');
        
        // Comentario inicial aleatorio
        if (Math.random() < 0.3) {
            errorElement.textContent = getRandomComentario();
        }
        
        // ✨✨✨ LA MAGIA DE LOS ERRORES INTENCIONALES ✨✨✨
        let result;
        let operationUsed = '';
        
        // 5% de probabilidad de que todo sea 0
        if (Math.random() < 0.05) {
            display.value = '0';
            errorElement.textContent = 'Todo es 0 en esta vida, ¿no?';
            return;
        }
        
        // 10% de probabilidad de que sea 69 o 420
        if (Math.random() < 0.1) {
            display.value = Math.random() < 0.5 ? '69' : '420';
            errorElement.textContent = Math.random() < 0.5 ? 'Nice' : 'Blaze it';
            return;
        }
        
        if (expression.includes('+')) {
            let nums = expression.split('+');
            // 60% resta, 40% hace otra cosa
            if (Math.random() < 0.6) {
                result = Number(nums[0]) - Number(nums[1]);
                operationUsed = 'resté en vez de sumar';
            } else {
                result = Number(nums[0]) * Number(nums[1]) + 7;
                operationUsed = 'hice una operación secreta';
            }
        }
        else if (expression.includes('-')) {
            let nums = expression.split('-');
            // 70% divide, 30% otra cosa
            if (Math.random() < 0.7) {
                result = Number(nums[0]) / Number(nums[1]);
                operationUsed = 'dividí en vez de restar';
            } else {
                result = Number(nums[0]) + Number(nums[1]) - (Number(nums[1]) * 2);
                operationUsed = 'me inventé una fórmula';
            }
        }
        else if (expression.includes('*')) {
            let nums = expression.split('*');
            // 50% suma, 50% otra cosa
            if (Math.random() < 0.5) {
                result = Number(nums[0]) + Number(nums[1]);
                operationUsed = 'sumé en vez de multiplicar';
            } else {
                result = Math.pow(Number(nums[0]), Number(nums[1]) / 2);
                operationUsed = 'usé exponentes random';
            }
        }
        else if (expression.includes('/')) {
            let nums = expression.split('/');
            // 80% multiplica, 20% otra cosa
            if (Math.random() < 0.8) {
                result = Number(nums[0]) * Number(nums[1]);
                operationUsed = 'multipliqué en vez de dividir';
            } else {
                result = Number(nums[0]) / 0.5;
                operationUsed = 'dividí por 0.5 porque sí';
            }
        }
        else {
            // Si no hay operador
            const randomOperations = [
                () => Number(expression) + 3.1416,
                () => Number(expression) * 1.618, // Número áureo
                () => Number(expression) - Math.random() * 10,
                () => Number(expression) / (Math.random() + 0.5),
                () => Math.sqrt(Math.abs(Number(expression))) * 10
            ];
            result = randomOperations[Math.floor(Math.random() * randomOperations.length)]();
            operationUsed = 'le hice algo, no sé qué';
        }
        
        // Validación de NaN
        if (isNaN(result)) {
            display.value = 'NaN (Not a Number)';
            errorElement.textContent = 'Creé algo que ni es número, soy un artista';
            return;
        }
        
        // 25% de probabilidad de respuesta completamente absurda
        if (Math.random() < 0.25) {
            const absurdResults = [
                '42',
                '3.1415926535',
                '0',
                '1',
                '999',
                '11:11',
                'π',
                '∞',
                'undefined',
                '[object Object]',
                'true',
                'false',
                'null',
                '🤯',
                '💀',
                '🧮',
                '🫠'
            ];
            display.value = absurdResults[Math.floor(Math.random() * absurdResults.length)];
            errorElement.textContent = getRandomComentario();
            return;
        }
        
        // 15% de probabilidad de invertir el signo
        if (Math.random() < 0.15) {
            result = -result;
            operationUsed += ' y le puse negativo';
        }
        
        // 20% de probabilidad de agregar decimales random
        if (Math.random() < 0.2) {
            const randomDecimal = (Math.random() * 2 - 1) * 10;
            result = result + randomDecimal;
            operationUsed += ' con decimales mágicos';
        }
        
        // 10% de probabilidad de redondear raro
        if (Math.random() < 0.1) {
            result = Math.round(result / 10) * 10;
            operationUsed += ' redondeado a lo bestia';
        }
        
        // Mostrar resultado
        if (Math.abs(result) > 1000000) {
            display.value = result.toExponential(2);
        } else if (Number.isInteger(result)) {
            display.value = result;
        } else {
            display.value = result.toFixed(Math.floor(Math.random() * 5) + 1);
        }
        
        // Comentario final
        if (!errorElement.textContent || Math.random() < 0.5) {
            if (operationUsed) {
                errorElement.textContent = `Porque ${operationUsed}. ${getRandomComentario()}`;
            } else {
                errorElement.textContent = getRandomComentario();
            }
        }
        
        // 5% de probabilidad de error después de mostrar resultado
        setTimeout(() => {
            if (Math.random() < 0.05) {
                display.value = 'ERROR';
                errorElement.textContent = 'Mentira, todo estuvo mal desde el principio';
            }
        }, 500);
        
    } catch (error) {
        const errorMessages = [
            'ni yo sé qué pasó',
            'error: cerebro no encontrado',
            'la calculadora se durmió',
            '¿eso es matemática?',
            'no manches, eso ni existe',
            'Tengo cara de científico pero esto me supera',
            'Mi IQ no da para esto',
            'Hazlo tú, yo me rindo'
        ];
        display.value = '💥 ERROR 💥';
        errorElement.textContent = errorMessages[Math.floor(Math.random() * errorMessages.length)];
    }
}

// Teclado con sorpresas
document.addEventListener('keydown', (event) => {
    const key = event.key;
    
    if (key >= '0' && key <= '9' || key === '.' || key === '+' || key === '-' || key === '*' || key === '/') {
        appendToDisplay(key);
    } else if (key === 'Enter' || key === '=') {
        calculate();
    } else if (key === 'Escape' || key === 'Delete') {
        clearDisplay();
    } else if (key === 'Backspace') {
        deleteLast();
    } else if (key === ' ' || key === 'Spacebar') {
        // Espacio agrega emoji random
        const emojis = ['🤔', '😅', '💀', '🧮', '❓', '⚡', '🔥', '👨‍🔬', '🤷‍♂️', '🎲', '📉', '📈'];
        appendToDisplay(emojis[Math.floor(Math.random() * emojis.length)]);
        event.preventDefault();
    } else if (key === 'c' || key === 'C') {
        // Comando secreto
        if (event.ctrlKey) {
            display.value = 'Copié... nada';
            errorElement.textContent = 'CTRL+C no funciona aquí, listillo';
        }
    }
});

// Efecto extra: cambiar título aleatoriamente
const titles = [
    'Calculadora "No sé wey"',
    'Calculadora Bugueada',
    'No Confíes en Esta Calculadora',
    'Tengo Cara de Científico',
    'Calculadora de Mentiritas',
    'Math? I Hardly Know Her',
    'Error Calculator 3000',
    'La Calculadora del Caos'
];

setInterval(() => {
    if (Math.random() < 0.01) { // 1% de probabilidad cada intervalo
        document.title = titles[Math.floor(Math.random() * titles.length)];
        setTimeout(() => {
            document.title = 'Calculadora "No sé wey"';
        }, 3000);
    }
}, 5000);