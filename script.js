/**
 * ECO - HUELLA PERÚ | Lógica de Interacción y Gestión de Estado
 * Controla las 3 interfaces: Nivel Económico, Impacto Ambiental y Horarios.
 */

// 1. BASE DE DATOS DE RECOMENDACIONES POR PERFIL Y PRESUPUESTO
const recommendationsDB = [
    // ESTUDIANTES UNIVERSITARIOS
    {
        id: 101,
        profile: 'estudiante',
        budgetCategory: 'cero',
        costText: 'S/ 0 (Ahorro directo)',
        title: 'Apuntes Digitales y Libros Compartidos',
        description: 'Evita imprimir separatas semanales utilizando lectores PDF en clase y compartiendo bibliografía digital en grupos de estudio.',
        co2Saved: 1.8,
        image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=600&q=80',
        tag: 'Campus Verde'
    },
    {
        id: 102,
        profile: 'estudiante',
        budgetCategory: 'cero',
        costText: 'S/ 0 (Ahorro en pasajes)',
        title: 'Caminata o Bicicleta en Tramos Cortos',
        description: 'Para distancias menores a 3 km hacia la universidad o paradero troncal, reemplaza los colectivos informales por caminata activa.',
        co2Saved: 3.2,
        image: 'https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&w=600&q=80',
        tag: 'Movilidad Activa'
    },
    {
        id: 103,
        profile: 'estudiante',
        budgetCategory: 'bajo',
        costText: 'S/ 15 - S/ 25 (Pago único)',
        title: 'Tomatodo Reutilizable y Táper Universitario',
        description: 'Lleva agua filtrada de casa y evita comprar botellas descartables o envases de tecnopor en los alrededores del campus.',
        co2Saved: 2.4,
        image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80',
        tag: 'Cero Plástico'
    },

    // DOCENTES Y SUPERIORES
    {
        id: 201,
        profile: 'docente',
        budgetCategory: 'cero',
        costText: 'S/ 0 (Gestión Académica)',
        title: 'Evaluaciones y Rúbricas 100% Digitales',
        description: 'Implementa entregas y retroalimentación mediante aulas virtuales, eliminando el uso de papel bond en exámenes parciales.',
        co2Saved: 4.5,
        image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80',
        tag: 'Liderazgo Docente'
    },
    {
        id: 202,
        profile: 'docente',
        budgetCategory: 'bajo',
        costText: 'S/ 35 - S/ 50',
        title: 'Regleta Inteligente en Oficina / Estudio',
        description: 'Elimina el consumo "vampiro" de monitores, impresoras y cargadores al finalizar las horas de investigación o dictado.',
        co2Saved: 3.8,
        image: 'https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&w=600&q=80',
        tag: 'Eficiencia Energética'
    },
    {
        id: 203,
        profile: 'docente',
        budgetCategory: 'medio',
        costText: 'S/ 80 - S/ 150',
        title: 'Carpooling Docente o Movilidad Integrada',
        description: 'Coordina rutas compartidas con colegas de facultad que vivan en distritos aledaños para reducir viajes en auto individual.',
        co2Saved: 6.5,
        image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=600&q=80',
        tag: 'Transporte Compartido'
    },

    // TRABAJADORES NORMALES / OPERATIVOS
    {
        id: 301,
        profile: 'trabajador',
        budgetCategory: 'cero',
        costText: 'S/ 0 (Ahorro en recibo)',
        title: 'Desconexión Nocturna y Uso de Luz Natural',
        description: 'Aprovecha la iluminación natural en espacios de trabajo y desconecta electrodomésticos no esenciales antes de salir.',
        co2Saved: 2.9,
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80',
        tag: 'Ahorro en Hogar'
    },
    {
        id: 302,
        profile: 'trabajador',
        budgetCategory: 'bajo',
        costText: 'S/ 20 - S/ 40',
        title: 'Lonchera Saludable con Insumos Locales',
        description: 'Prepara tus almuerzos con productos frescos de mercados locales, evitando delivery en envases plásticos y comida ultraprocesada.',
        co2Saved: 3.6,
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80',
        tag: 'Consumo Local'
    },
    {
        id: 303,
        profile: 'trabajador',
        budgetCategory: 'medio',
        costText: 'S/ 60 - S/ 120',
        title: 'Kit de Iluminación LED de Alta Eficiencia',
        description: 'Reemplaza focos antiguos en casa por tecnología LED de bajo consumo, reduciendo hasta un 75% el gasto eléctrico mensual.',
        co2Saved: 5.2,
        image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=600&q=80',
        tag: 'Hogar Sostenible'
    }
];

// 2. BASE DE DATOS DE HORARIOS Y RUTINAS POR PERFIL Y JORNADA
const schedulesDB = {
    estudiante: {
        diurna: [
            { time: '07:00 AM', title: 'Salida al Campus', desc: 'Lleva tu tomatodo lleno desde casa y utiliza transporte masivo (Metropolitano, Tren Eléctrico o Corredores).', impact: '-1.2 kg CO₂' },
            { time: '10:30 AM', title: 'Bloque de Clases', desc: 'Toma notas en formato digital o reutiliza cuadernos de ciclos anteriores. Evita impresiones innecesarias.', impact: '-0.6 kg CO₂' },
            { time: '01:30 PM', title: 'Almuerzo Universitario', desc: 'Prefiere comedores con vajilla lavable en lugar de menús para llevar en tecnopor.', impact: '-0.9 kg CO₂' },
            { time: '07:00 PM', title: 'Estudio Nocturno en Casa', desc: 'Configura tu laptop en modo ahorro de energía y apaga luces de habitaciones vacías.', impact: '-0.5 kg CO₂' }
        ],
        nocturna: [
            { time: '02:00 PM', title: 'Preparación Pre-Clases', desc: 'Carga tus dispositivos al 100% durante la tarde y desconecta el cargador antes de salir.', impact: '-0.4 kg CO₂' },
            { time: '05:30 PM', title: 'Traslado en Hora Punta', desc: 'Combina caminata rápida hacia paraderos principales para evitar congestión vehicular.', impact: '-1.5 kg CO₂' },
            { time: '10:15 PM', title: 'Retorno Seguro y Eficiente', desc: 'Comparte ruta de retorno con compañeros de tu misma zona residencial.', impact: '-1.1 kg CO₂' }
        ],
        hibrida: [
            { time: '08:30 AM', title: 'Clases Virtuales', desc: 'Usa luz natural junto a una ventana y apaga la cámara cuando no sea indispensable para reducir tráfico de datos.', impact: '-0.7 kg CO₂' },
            { time: '01:00 PM', title: 'Alimentación sin Delivery', desc: 'Cocina en casa aprovechando insumos locales y evita pedidos con empaques descartables.', impact: '-1.3 kg CO₂' }
        ]
    },
    docente: {
        diurna: [
            { time: '07:30 AM', title: 'Traslado Coordinado', desc: 'Aplica movilidad compartida (carpooling) con colegas o usa transporte integrado.', impact: '-2.8 kg CO₂' },
            { time: '11:00 AM', title: 'Gestión de Aula Sin Papel', desc: 'Proyecta lecturas y recibe trabajos mediante plataformas digitales institucionales.', impact: '-1.5 kg CO₂' },
            { time: '04:00 PM', title: 'Cierre de Oficina', desc: 'Apaga completamente equipos de cómputo, proyectores y aire acondicionado al terminar la jornada.', impact: '-1.9 kg CO₂' }
        ],
        nocturna: [
            { time: '04:30 PM', title: 'Preparación de Sesiones', desc: 'Optimiza presentaciones en modo oscuro para reducir consumo energético en pantallas.', impact: '-0.6 kg CO₂' },
            { time: '06:30 PM', title: 'Dictado Vespertino', desc: 'Fomenta en los estudiantes el uso de materiales digitales y reducción de residuos en aula.', impact: '-1.4 kg CO₂' }
        ],
        hibrida: [
            { time: '09:00 AM', title: 'Asesoría Remota', desc: 'Evita desplazamientos innecesarios realizando tutorías y reuniones administrativas por videollamada.', impact: '-3.4 kg CO₂' },
            { time: '03:00 PM', title: 'Investigación Eficiente', desc: 'Usa regletas con interruptor para cortar energía fantasma al concluir tu jornada.', impact: '-0.9 kg CO₂' }
        ]
    },
    trabajador: {
        diurna: [
            { time: '06:45 AM', title: 'Inicio de Jornada', desc: 'Desconecta cargadores y termos eléctricos antes de salir de vivienda. Lleva tu propia lonchera.', impact: '-1.4 kg CO₂' },
            { time: '01:00 PM', title: 'Hora de Refrigerio', desc: 'Usa cubiertos y envases reutilizables. Separa residuos orgánicos de reciclables en el comedor.', impact: '-1.1 kg CO₂' },
            { time: '06:30 PM', title: 'Retorno y Hogar', desc: 'Usa iluminación LED focalizada y junta cargas completas para el lavado de ropa.', impact: '-1.6 kg CO₂' }
        ],
        nocturna: [
            { time: '05:00 PM', title: 'Preparación de Turno', desc: 'Prepara alimentos en lote para toda la semana, ahorrando gas y electricidad diaria.', impact: '-1.8 kg CO₂' },
            { time: '11:00 PM', title: 'Pausa Activa Sostenible', desc: 'Utiliza termos térmicos para bebidas calientes en lugar de vasos descartables de máquina.', impact: '-0.8 kg CO₂' }
        ],
        hibrida: [
            { time: '08:00 AM', title: 'Trabajo desde Casa', desc: 'Ubica tu estación de trabajo cerca de ventanas para evitar encender focos durante el día.', impact: '-1.2 kg CO₂' },
            { time: '05:30 PM', title: 'Cierre de Jornada', desc: 'Apaga el router y equipos periféricos si no se utilizarán durante la noche.', impact: '-0.7 kg CO₂' }
        ]
    }
};

// 3. ESTADO GLOBAL DE LA APLICACIÓN
let appState = {
    currentProfile: 'estudiante',
    registeredActivities: [
        { id: 1, name: 'Uso de transporte público troncal', type: 'positivo', kg: 2.1 },
        { id: 2, name: 'Uso de tomatodo reutilizable', type: 'positivo', kg: 0.8 }
    ]
};

// 4. NAVEGACIÓN ENTRE LAS 3 INTERFACES
function switchTab(tabId) {
    document.querySelectorAll('.tab-panel').forEach(panel => {
        panel.classList.remove('active');
    });

    const targetPanel = document.getElementById(tabId);
    if (targetPanel) targetPanel.classList.add('active');

    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('border-ecoBlue', 'bg-ecoBlue', 'text-white', 'shadow-md');
        btn.classList.add('border-slate-200', 'bg-white', 'text-ecoBlue');
        const iconBox = btn.querySelector('div');
        const iconSvg = btn.querySelector('svg');
        if (iconBox) {
            iconBox.classList.remove('bg-white/15');
            iconBox.classList.add('bg-ecoBlue-soft');
        }
        if (iconSvg) {
            iconSvg.classList.remove('text-ecoGreen');
            iconSvg.classList.add('text-ecoBlue');
        }
    });

    const activeBtnId = 'btn-tab-' + tabId.split('-')[1];
    const activeBtn = document.getElementById(activeBtnId);
    if (activeBtn) {
        activeBtn.classList.remove('border-slate-200', 'bg-white', 'text-ecoBlue');
        activeBtn.classList.add('border-ecoBlue', 'bg-ecoBlue', 'text-white', 'shadow-md');
        const iconBox = activeBtn.querySelector('div');
        const iconSvg = activeBtn.querySelector('svg');
        if (iconBox) {
            iconBox.classList.remove('bg-ecoBlue-soft');
            iconBox.classList.add('bg-white/15');
        }
        if (iconSvg) {
            iconSvg.classList.remove('text-ecoBlue');
            iconSvg.classList.add('text-ecoGreen');
        }
    }
}

// 5. CAMBIO DE SEGMENTO DE USUARIO
function handleProfileChange(newProfile) {
    appState.currentProfile = newProfile;

    document.getElementById('global-profile-selector').value = newProfile;
    document.getElementById('mobile-profile-selector').value = newProfile;

    document.querySelectorAll('.segment-card').forEach(card => {
        card.classList.remove('border-ecoBlue', 'bg-ecoBlue-soft/60');
        card.classList.add('border-slate-200', 'bg-white');
    });
    const activeCard = document.getElementById('card-seg-' + newProfile);
    if (activeCard) {
        activeCard.classList.remove('border-slate-200', 'bg-white');
        activeCard.classList.add('border-ecoBlue', 'bg-ecoBlue-soft/60');
    }

    renderEconomicRecommendations();
    renderScheduleTimeline();

    const profileNames = {
        estudiante: 'Estudiante Universitario',
        docente: 'Docente / Directivo Superior',
        trabajador: 'Trabajador General'
    };
    showToast('Perfil Actualizado', `Adaptado para: ${profileNames[newProfile]}`);
}

// 6. INTERFAZ 1: RECOMENDACIONES ECONÓMICAS
function renderEconomicRecommendations() {
    const container = document.getElementById('economic-cards-container');
    const budgetFilter = document.getElementById('budget-filter').value;

    const filtered = recommendationsDB.filter(item => {
        const matchProfile = item.profile === appState.currentProfile;
        const matchBudget = budgetFilter === 'todos' || item.budgetCategory === budgetFilter;
        return matchProfile && matchBudget;
    });

    if (filtered.length === 0) {
        container.innerHTML = `
            <div class="col-span-full bg-ecoSurface border border-slate-200 rounded-3xl p-10 text-center space-y-3">
                <p class="text-lg font-bold text-ecoBlue">No hay actividades exactas en este rango de inversión</p>
                <p class="text-sm text-slate-500">Prueba seleccionando "Todos los presupuestos" para ver opciones accesibles.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = filtered.map(item => `
        <article class="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
            <div>
                <div class="relative h-48 overflow-hidden bg-ecoBlue">
                    <img 
                        src="${item.image}" 
                        alt="${item.title}" 
                        onerror="this.src='https://placehold.co/600x400/0F4C81/FFFFFF?text=ECO+PERU'"
                        class="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    >
                    <span class="absolute top-3 left-3 bg-ecoBlue/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full">
                        ${item.tag}
                    </span>
                    <span class="absolute bottom-3 right-3 bg-ecoGreen text-white text-xs font-extrabold px-3 py-1 rounded-xl shadow">
                        -${item.co2Saved} kg CO₂/sem
                    </span>
                </div>

                <div class="p-6 space-y-3">
                    <div class="inline-flex items-center space-x-1.5 text-xs font-bold text-ecoBlue bg-ecoBlue-soft px-3 py-1 rounded-lg">
                        <svg class="w-3.5 h-3.5 text-ecoGreen" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                        </svg>
                        <span>Inversión: ${item.costText}</span>
                    </div>

                    <h3 class="text-lg font-extrabold text-ecoBlue leading-snug">${item.title}</h3>
                    <p class="text-sm text-slate-600 leading-relaxed">${item.description}</p>
                </div>
            </div>

            <div class="px-6 pb-6 pt-2">
                <button onclick="adoptRecommendation(${item.id})" class="w-full bg-ecoBlue hover:bg-ecoBlue-light text-white font-bold py-3 px-4 rounded-xl text-sm transition flex items-center justify-center space-x-2 shadow-sm">
                    <svg class="w-4 h-4 text-ecoGreen" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/>
                    </svg>
                    <span>Sumar a mi Impacto Ambiental</span>
                </button>
            </div>
        </article>
    `).join('');
}

function adoptRecommendation(id) {
    const item = recommendationsDB.find(r => r.id === id);
    if (!item) return;

    appState.registeredActivities.unshift({
        id: Date.now(),
        name: item.title,
        type: 'positivo',
        kg: item.co2Saved
    });

    updateImpactDashboard();
    showToast('¡Acción Adoptada!', `Ahorraste ${item.co2Saved} kg de CO₂. Revisa el Módulo 02.`);
}

// 7. INTERFAZ 2: CALCULADORA DE IMPACTO AMBIENTAL
function addCustomActivity(event) {
    event.preventDefault();
    const nameInput = document.getElementById('custom-act-name');
    const typeInput = document.getElementById('custom-act-type');
    const kgInput = document.getElementById('custom-act-kg');

    const name = nameInput.value.trim();
    const type = typeInput.value;
    const kg = parseFloat(kgInput.value);

    if (!name || isNaN(kg) || kg <= 0) return;

    appState.registeredActivities.unshift({
        id: Date.now(),
        name,
        type,
        kg
    });

    nameInput.value = '';
    kgInput.value = '';

    updateImpactDashboard();
    showToast('Actividad Registrada', `${name} (${type === 'positivo' ? '-' : '+'}${kg} kg CO₂)`);
}

function removeActivity(id) {
    appState.registeredActivities = appState.registeredActivities.filter(act => act.id !== id);
    updateImpactDashboard();
}

function resetCalculator() {
    appState.registeredActivities = [];
    updateImpactDashboard();
    showToast('Registro Reiniciado', 'Tu balance ambiental ha vuelto a cero.');
}

function updateImpactDashboard() {
    const listContainer = document.getElementById('impact-activities-list');
    const countBadge = document.getElementById('activity-count-badge');
    const netDisplay = document.getElementById('net-co2-display');
    const headerDisplay = document.getElementById('header-co2-saved');
    const progressBar = document.getElementById('impact-progress-bar');
    const percentageText = document.getElementById('reduction-percentage');
    const levelBadge = document.getElementById('impact-level-badge');
    const treesEq = document.getElementById('trees-equivalent');
    const kmEq = document.getElementById('km-equivalent');

    countBadge.textContent = `${appState.registeredActivities.length} actividades`;

    if (appState.registeredActivities.length === 0) {
        listContainer.innerHTML = `
            <div class="text-center py-8 text-slate-400 text-sm border-2 border-dashed border-slate-200 rounded-2xl">
                Aún no hay actividades registradas. Agrega una arriba o selecciona recomendaciones en el Módulo 01.
            </div>
        `;
    } else {
        listContainer.innerHTML = appState.registeredActivities.map(act => {
            const isPositive = act.type === 'positivo';
            return `
                <div class="flex items-center justify-between p-3.5 rounded-2xl border ${isPositive ? 'border-ecoGreen/30 bg-ecoGreen/5' : 'border-red-200 bg-red-50/50'}">
                    <div class="flex items-center space-x-3">
                        <span class="w-2.5 h-2.5 rounded-full ${isPositive ? 'bg-ecoGreen' : 'bg-red-500'}"></span>
                        <div>
                            <p class="text-sm font-bold text-ecoBlue">${act.name}</p>
                            <p class="text-xs text-slate-500">${isPositive ? 'Reducción de huella' : 'Emisión generada'}</p>
                        </div>
                    </div>
                    <div class="flex items-center space-x-3">
                        <span class="text-sm font-extrabold ${isPositive ? 'text-ecoGreen' : 'text-red-600'}">
                            ${isPositive ? '-' : '+'}${act.kg.toFixed(1)} kg
                        </span>
                        <button onclick="removeActivity(${act.id})" title="Eliminar" class="text-slate-400 hover:text-red-500 transition p-1">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
                            </svg>
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    }

    let netSaved = 0;
    appState.registeredActivities.forEach(act => {
        if (act.type === 'positivo') netSaved += act.kg;
        else netSaved -= act.kg;
    });

    const formattedNet = netSaved >= 0 ? `-${netSaved.toFixed(1)} kg CO₂` : `+${Math.abs(netSaved).toFixed(1)} kg CO₂`;
    netDisplay.textContent = formattedNet;
    headerDisplay.textContent = `${Math.max(0, netSaved).toFixed(1)} kg`;

    const weeklyGoal = 15;
    const pct = Math.min(100, Math.max(0, Math.round((netSaved / weeklyGoal) * 100)));
    progressBar.style.width = `${pct}%`;
    percentageText.textContent = `${pct}% de la meta semanal (${weeklyGoal} kg)`;

    if (netSaved >= 8) {
        levelBadge.textContent = 'Impacto Altamente Positivo • Líder Eco';
        levelBadge.className = 'inline-block px-3 py-1 rounded-full text-xs font-bold bg-ecoGreen text-white';
        netDisplay.className = 'text-4xl font-extrabold text-ecoGreen my-2';
    } else if (netSaved >= 0) {
        levelBadge.textContent = 'Balance Positivo • En Progreso';
        levelBadge.className = 'inline-block px-3 py-1 rounded-full text-xs font-bold bg-ecoBlue-light text-white';
        netDisplay.className = 'text-4xl font-extrabold text-ecoGreen my-2';
    } else {
        levelBadge.textContent = 'Alerta: Emisiones Superan el Ahorro';
        levelBadge.className = 'inline-block px-3 py-1 rounded-full text-xs font-bold bg-red-500 text-white';
        netDisplay.className = 'text-4xl font-extrabold text-red-400 my-2';
    }

    const positiveOnly = Math.max(0, netSaved);
    treesEq.textContent = (positiveOnly / 0.4).toFixed(1);
    kmEq.textContent = `${Math.round(positiveOnly / 0.2)} km`;
}

// 8. INTERFAZ 3: HORARIOS Y RUTINAS
function renderScheduleTimeline() {
    const container = document.getElementById('timeline-container');
    const scheduleType = document.getElementById('schedule-filter').value;
    const titleEl = document.getElementById('schedule-title');
    const subtitleEl = document.getElementById('schedule-subtitle');

    const profileTitles = {
        estudiante: 'Estudiante Universitario',
        docente: 'Docente y Directivo Superior',
        trabajador: 'Trabajador General'
    };

    const scheduleSubtitles = {
        diurna: 'Optimizado para jornadas de mañana y tarde sin afectar tus tiempos.',
        nocturna: 'Diseñado para turnos vespertinos, nocturnos y retorno seguro.',
        hibrida: 'Estrategias de ahorro energético y digital para trabajo o estudio remoto.'
    };

    titleEl.textContent = `Cronograma Sostenible: ${profileTitles[appState.currentProfile]}`;
    subtitleEl.textContent = scheduleSubtitles[scheduleType];

    const items = schedulesDB[appState.currentProfile][scheduleType] || [];

    container.innerHTML = items.map(slot => `
        <div class="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            <div class="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-ecoBlue text-ecoGreen shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3"/>
                </svg>
            </div>
            
            <div class="w-[calc(100%-3.5rem)] md:w-[calc(50%-2.5rem)] bg-ecoSurface hover:bg-white border border-slate-200 hover:border-ecoBlue/40 p-5 rounded-2xl shadow-sm transition">
                <div class="flex items-center justify-between mb-2">
                    <span class="text-xs font-extrabold text-ecoBlue bg-ecoBlue-soft px-3 py-1 rounded-lg">${slot.time}</span>
                    <span class="text-xs font-bold text-ecoGreen bg-ecoGreen/15 px-2.5 py-1 rounded-lg">${slot.impact}</span>
                </div>
                <h4 class="text-base font-extrabold text-ecoBlue mb-1">${slot.title}</h4>
                <p class="text-sm text-slate-600 leading-relaxed">${slot.desc}</p>
            </div>
        </div>
    `).join('');
}

// 9. NOTIFICACIÓN TOAST
let toastTimeout;
function showToast(title, message) {
    const toast = document.getElementById('toast-notification');
    document.getElementById('toast-title').textContent = title;
    document.getElementById('toast-message').textContent = message;

    toast.classList.remove('translate-y-24', 'opacity-0');
    toast.classList.add('translate-y-0', 'opacity-100');

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.remove('translate-y-0', 'opacity-100');
        toast.classList.add('translate-y-24', 'opacity-0');
    }, 3200);
}

// 10. INICIALIZACIÓN
window.addEventListener('DOMContentLoaded', () => {
    renderEconomicRecommendations();
    updateImpactDashboard();
    renderScheduleTimeline();
});