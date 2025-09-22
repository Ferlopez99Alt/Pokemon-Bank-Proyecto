/* =========================================
   POKEMON BANK ATM - MAIN.JS
   Funciones base y utilidades comunes
   ========================================= */

/* =========================================
   1. CONFIGURACION GLOBAL
   ========================================= */
const PokemonBankATM = {
    version: '1.0.0',
    debug: true, // Cambiar a false en produccion
    
    // Configuración de la aplicacion
    config: {
        pinLength: 4,
        sessionTimeout: 300000, // 5 minutos en millisegundos
        maxLoginAttempts: 3,
        currency: 'USD',
        locale: 'es-SV'
    },
    
    // Estado de la sesion actual
    session: {
        isLoggedIn: false,
        currentUser: null,
        loginTime: null,
        lastActivity: null
    }
};

/* =========================================
   2. UTILIDADES DE FORMATO
   ========================================= */

/**
 * Formatea un numero como moneda
 * @param {number} amount - Cantidad a formatear
 * @param {string} currency - Codigo de moneda (default: USD)
 * @return {string} - Cantidad formateada
 */
function formatCurrency(amount, currency = PokemonBankATM.config.currency) {
    if (isNaN(amount)) return '$0.00';
    
    try {
        return new Intl.NumberFormat(PokemonBankATM.config.locale, {
            style: 'currency',
            currency: currency,
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(amount);
    } catch (error) {
        // Fallback si Intl no esta disponible
        const sign = amount >= 0 ? '' : '-';
        const absAmount = Math.abs(amount);
        return `${sign}$${absAmount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
    }
}

/**
 * Formatea una fecha segun el locale configurado
 * @param {Date|string} date - Fecha a formatear
 * @param {Object} options - Opciones de formato
 * @return {string} - Fecha formateada
 */
function formatDate(date, options = {}) {
    const dateObj = date instanceof Date ? date : new Date(date);
    
    if (isNaN(dateObj.getTime())) {
        return 'Fecha inválida';
    }
    
    const defaultOptions = {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        ...options
    };
    
    try {
        return new Intl.DateTimeFormat(PokemonBankATM.config.locale, defaultOptions).format(dateObj);
    } catch (error) {
        // Fallback simple
        return dateObj.toLocaleDateString();
    }
}

/**
 * Formatea una fecha con hora
 * @param {Date|string} date - Fecha a formatear
 * @return {string} - Fecha y hora formateada
 */
function formatDateTime(date) {
    return formatDate(date, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

/**
 * Formatea solo la hora
 * @param {Date|string} date - Fecha a formatear
 * @return {string} - Hora formateada
 */
function formatTime(date) {
    const dateObj = date instanceof Date ? date : new Date(date);
    
    if (isNaN(dateObj.getTime())) {
        return 'Hora inválida';
    }
    
    return dateObj.toLocaleTimeString(PokemonBankATM.config.locale, {
        hour: '2-digit',
        minute: '2-digit'
    });
}

/**
 * Formatea numero de cuenta (oculta digitos medios)
 * @param {string} accountNumber - Numero de cuenta completo
 * @return {string} - Numero parcialmente oculto
 */
function formatAccountNumber(accountNumber) {
    if (!accountNumber || accountNumber.length < 8) return accountNumber;
    
    const visible = 4; // Mostrar ultimos 4 dígitos
    const hidden = accountNumber.length - visible;
    return '•'.repeat(hidden) + accountNumber.slice(-visible);
}

/* =========================================
   3. FUNCIONES DE VALIDACION
   ========================================= */

/**
 * Valida un PIN de 4 digitos
 * @param {string} pin - PIN a validar
 * @return {Object} - Resultado de validacion
 */
function validatePIN(pin) {
    const result = {
        isValid: false,
        errors: []
    };
    
    if (!pin) {
        result.errors.push('PIN es requerido');
        return result;
    }
    
    const pinStr = pin.toString();
    
    if (pinStr.length !== PokemonBankATM.config.pinLength) {
        result.errors.push(`PIN debe tener ${PokemonBankATM.config.pinLength} dígitos`);
    }
    
    if (!/^\d+$/.test(pinStr)) {
        result.errors.push('PIN debe contener solo números');
    }
    
    // Validar que no sean todos numeros iguales
    if (/^(\d)\1+$/.test(pinStr)) {
        result.errors.push('PIN no puede ser todos números iguales');
    }
    
    result.isValid = result.errors.length === 0;
    return result;
}

/**
 * Valida un monto monetario
 * @param {number|string} amount - Monto a validar
 * @param {number} min - Monto minimo (opcional)
 * @param {number} max - Monto maximo (opcional)
 * @return {Object} - Resultado de validacion
 */
function validateAmount(amount, min = 0, max = null) {
    const result = {
        isValid: false,
        errors: []
    };
    
    const numAmount = parseFloat(amount);
    
    if (isNaN(numAmount)) {
        result.errors.push('Debe ingresar un monto válido');
        return result;
    }
    
    if (numAmount < min) {
        result.errors.push(`Monto mínimo es ${formatCurrency(min)}`);
    }
    
    if (max !== null && numAmount > max) {
        result.errors.push(`Monto máximo es ${formatCurrency(max)}`);
    }
    
    if (numAmount <= 0) {
        result.errors.push('El monto debe ser mayor a cero');
    }
    
    // Validar que tenga maximo 2 decimales
    const decimalPlaces = (numAmount.toString().split('.')[1] || '').length;
    if (decimalPlaces > 2) {
        result.errors.push('Máximo 2 decimales permitidos');
    }
    
    result.isValid = result.errors.length === 0;
    return result;
}

/**
 * Validar PIN del usuario
 * @param {string} inputPin - PIN ingresado por el usuario
 * @return {Object} - Resultado de la validacion con datos del usuario si es exitoso
 */
function authenticateUser(inputPin) {
    const result = {
        isValid: false,
        user: null,
        errors: []
    };
    
    // Primero validar formato del PIN
    const pinValidation = validatePIN(inputPin);
    if (!pinValidation.isValid) {
        result.errors = pinValidation.errors;
        return result;
    }
    
    // Verificar PIN contra sample-data.js
    if (typeof userData !== 'undefined' && userData.user && userData.user.pin) {
        if (inputPin === userData.user.pin) {
            result.isValid = true;
            result.user = userData.user;
            
            if (PokemonBankATM.debug) {
                console.log('✅ Autenticación exitosa para:', userData.user.name);
            }
        } else {
            result.errors.push('PIN incorrecto');
            
            if (PokemonBankATM.debug) {
                console.log('❌ PIN incorrecto. PIN correcto es:', userData.user.pin);
            }
        }
    } else {
        // Fallback si sample-data.js no esta cargado
        result.errors.push('Error del sistema: datos de usuario no disponibles');
        
        if (PokemonBankATM.debug) {
            console.warn('sample-data.js no está cargado correctamente');
        }
    }
    
    return result;
}

/**
 * Obtener servicios de pago disponibles
 * @param {string} serviceType - Tipo de servicio (electricidad, agua, internet, telefono)
 * @return {Array} - Array de proveedores de servicio
 */
function getPaymentServices(serviceType = null) {
    if (typeof userData !== 'undefined' && userData.paymentServices) {
        if (serviceType) {
            return userData.paymentServices[serviceType] || [];
        }
        return userData.paymentServices;
    }
    
    // Fallback básico
    return {
        electricity: [{ name: "Empresa Eléctrica", code: "EE", fee: 2.50 }],
        water: [{ name: "Aguas Municipales", code: "AM", fee: 1.50 }],
        internet: [{ name: "Internet Provider", code: "IP", fee: 1.00 }],
        phone: [{ name: "Telefonía Móvil", code: "TM", fee: 1.00 }]
    };
}

/**
 * Obtener limites de transaccion
 * @param {string} transactionType - Tipo de transacción
 * @return {Object} - Límites para el tipo de transacción
 */
function getTransactionLimits(transactionType) {
    if (typeof userData !== 'undefined' && userData.transactionLimits) {
        return userData.transactionLimits[transactionType] || {};
    }
    
    // Fallback basico
    const defaultLimits = {
        deposit: { min: 10.00, max: 10000.00, dailyMax: 25000.00 },
        withdrawal: { min: 20.00, max: 2000.00, dailyMax: 3000.00 },
        payment: { min: 5.00, max: 5000.00, dailyMax: 10000.00 }
    };
    
    return defaultLimits[transactionType] || {};
}

/**
 * Obtiene los datos del usuario actual
 * @return {Object|null} - Datos del usuario o null si no está logueado
 */
function getUserData() {
    // Verificar que sample-data.js este cargado
    if (typeof userData !== 'undefined' && userData.user) {
        return userData.user;
    }
    
    // Si no esta cargado sample-data.js, mostrar advertencia
    if (PokemonBankATM.debug) {
        console.warn('sample-data.js no está cargado. Asegúrate de incluirlo antes de main.js');
    }
    
    // Fallback data para testing (solo si sample-data no esta disponible)
    return {
        name: "Ash Ketchum",
        accountNumber: "1234-5678-9012",
        balance: 25750.00,
        lastLogin: new Date().toISOString(),
        accountType: "Cuenta de Ahorros Pokémon"
    };
}

/**
 * Obtiene las transacciones del usuario
 * @param {Object} filters - Filtros opcionales
 * @return {Array} - Array de transacciones
 */
function getTransactions(filters = {}) {
    // Usar la funcion mejorada de sample-data.js si esta disponible
    if (typeof userData !== 'undefined' && typeof userData.getFilteredTransactions === 'function') {
        return userData.getFilteredTransactions(filters);
    }
    
    // Fallback: usar datos basicos si sample-data.js está cargado
    if (typeof userData !== 'undefined' && userData.transactions) {
        let transactions = [...userData.transactions];
        
        // Aplicar filtros basicos
        if (filters.type) {
            transactions = transactions.filter(t => t.type === filters.type);
        }
        
        if (filters.dateFrom) {
            const fromDate = new Date(filters.dateFrom);
            transactions = transactions.filter(t => new Date(t.date) >= fromDate);
        }
        
        if (filters.dateTo) {
            const toDate = new Date(filters.dateTo);
            transactions = transactions.filter(t => new Date(t.date) <= toDate);
        }
        
        if (filters.limit) {
            transactions = transactions.slice(0, filters.limit);
        }
        
        // Ordenar por fecha (mas reciente primero)
        transactions.sort((a, b) => {
            const dateA = new Date(a.date + 'T' + a.time);
            const dateB = new Date(b.date + 'T' + b.time);
            return dateB - dateA;
        });
        
        return transactions;
    }
    
    // Advertencia si sample-data.js no esta cargado
    if (PokemonBankATM.debug) {
        console.warn('sample-data.js no está cargado. Usando datos de prueba limitados.');
    }
    
    // Fallback data para testing (solo si sample-data no esta disponible)
    return [
        {
            id: 1,
            date: "2025-09-15",
            time: "14:30",
            type: "deposit",
            description: "Depósito en efectivo",
            location: "Sucursal Centro",
            amount: +1500.00,
            balance: 25750.00
        }
    ];
}

/**
 * Obtiene estadisticas del usuario
 * @return {Object} - Estadisticas calculadas
 */
function getUserStats() {
    // Usar la funcion mejorada de sample-data.js si esta disponible
    if (typeof userData !== 'undefined' && typeof userData.calculateStats === 'function') {
        return userData.calculateStats();
    }
    
    // Fallback: calcular estadisticas basicas
    const transactions = getTransactions();
    
    const stats = {
        totalTransactions: transactions.length,
        totalDeposits: 0,
        totalWithdrawals: 0,
        totalPayments: 0,
        totalInquiries: 0,
        depositAmount: 0,
        withdrawalAmount: 0,
        paymentAmount: 0,
        avgTransaction: 0,
        maxTransaction: 0,
        minTransaction: 0
    };
    
    let totalAmount = 0;
    let amounts = [];
    
    transactions.forEach(transaction => {
        const absAmount = Math.abs(transaction.amount);
        if (absAmount > 0) amounts.push(absAmount);
        
        switch (transaction.type) {
            case 'deposit':
                stats.totalDeposits++;
                stats.depositAmount += absAmount;
                totalAmount += absAmount;
                break;
            case 'withdrawal':
                stats.totalWithdrawals++;
                stats.withdrawalAmount += absAmount;
                totalAmount += absAmount;
                break;
            case 'payment':
                stats.totalPayments++;
                stats.paymentAmount += absAmount;
                totalAmount += absAmount;
                break;
            case 'inquiry':
                stats.totalInquiries++;
                break;
        }
    });
    
    if (amounts.length > 0) {
        stats.avgTransaction = totalAmount / amounts.length;
        stats.maxTransaction = Math.max(...amounts);
        stats.minTransaction = Math.min(...amounts);
    }
    
    return stats;
}

/* =========================================
   5. FUNCIONES DE NAVEGACION
   ========================================= */

/**
 * Navegar a una pagina especifica
 * @param {string} page - Nombre de la página (sin .html)
 * @param {Object} data - Datos opcionales a pasar
 */
function navigateTo(page, data = null) {
    if (PokemonBankATM.debug) {
        console.log(`Navegando a: ${page}`, data);
    }
    
    // Actualizar actividad de sesion
    updateLastActivity();
    
    // Si hay datos, guardarlos en sessionStorage
    if (data) {
        sessionStorage.setItem('navigationData', JSON.stringify(data));
    }
    
    // Navegar a la pagina
    window.location.href = `${page}.html`;
}

/**
 * Obtener datos de navegacion del sessionStorage
 * @return {Object|null} - Datos de navegación o null
 */
function getNavigationData() {
    const data = sessionStorage.getItem('navigationData');
    if (data) {
        sessionStorage.removeItem('navigationData');
        return JSON.parse(data);
    }
    return null;
}

/**
 * Volver a la pagina anterior
 */
function goBack() {
    window.history.back();
}

/**
 * Cerrar sesion y volver al login
 */
function logout() {
    if (PokemonBankATM.debug) {
        console.log('Cerrando sesión...');
    }
    
    // Limpiar datos de sesion
    PokemonBankATM.session = {
        isLoggedIn: false,
        currentUser: null,
        loginTime: null,
        lastActivity: null
    };
    
    // Limpiar storage
    sessionStorage.clear();
    localStorage.removeItem('pokemonBankSession');
    
    // Navegar al login
    window.location.href = 'login.html';
}

/* =========================================
   6. FUNCIONES DE SESION
   ========================================= */

/**
 * Iniciar sesion del usuario
 * @param {Object} userData - Datos del usuario
 */
function startSession(userData) {
    const now = new Date();
    
    PokemonBankATM.session = {
        isLoggedIn: true,
        currentUser: userData,
        loginTime: now,
        lastActivity: now
    };
    
    // Guardar en localStorage para persistencia
    localStorage.setItem('pokemonBankSession', JSON.stringify({
        userId: userData.accountNumber,
        loginTime: now.toISOString(),
        lastActivity: now.toISOString()
    }));
    
    if (PokemonBankATM.debug) {
        console.log('Sesión iniciada:', userData.name);
    }
}

/**
 * Verificar si la sesión esta activa
 * @return {boolean} - True si la sesión es válida
 */
function isSessionValid() {
    if (!PokemonBankATM.session.isLoggedIn) {
        // Intentar recuperar sesion del localStorage
        const savedSession = localStorage.getItem('pokemonBankSession');
        if (savedSession) {
            const sessionData = JSON.parse(savedSession);
            const lastActivity = new Date(sessionData.lastActivity);
            const now = new Date();
            
            // Verificar si la sesion no ha expirado
            if (now - lastActivity < PokemonBankATM.config.sessionTimeout) {
                // Restaurar sesión basica
                PokemonBankATM.session.isLoggedIn = true;
                PokemonBankATM.session.lastActivity = now;
                updateLastActivity();
                return true;
            } else {
                // Sesion expirada, limpiar
                localStorage.removeItem('pokemonBankSession');
                return false;
            }
        }
        return false;
    }
    
    // Verificar timeout de sesion
    const now = new Date();
    const timeDiff = now - PokemonBankATM.session.lastActivity;
    
    if (timeDiff > PokemonBankATM.config.sessionTimeout) {
        logout();
        return false;
    }
    
    return true;
}

/**
 * Actualizar la ultima actividad de la sesión
 */
function updateLastActivity() {
    const now = new Date();
    PokemonBankATM.session.lastActivity = now;
    
    // Actualizar en localStorage
    const savedSession = localStorage.getItem('pokemonBankSession');
    if (savedSession) {
        const sessionData = JSON.parse(savedSession);
        sessionData.lastActivity = now.toISOString();
        localStorage.setItem('pokemonBankSession', JSON.stringify(sessionData));
    }
}

/**
 * Proteger paginas que requieren autenticacion
 */
function requireAuth() {
    if (!isSessionValid()) {
        showNotification('Sesión expirada. Por favor, inicie sesión nuevamente.', 'warning');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
        return false;
    }
    return true;
}

/* =========================================
   7. FUNCIONES DE UI
   ========================================= */

/**
 * Mostrar notificacion al usuario
 * @param {string} message - Mensaje a mostrar
 * @param {string} type - Tipo de notificacion (success, error, warning, info)
 * @param {number} duration - Duracion en ms (opcional)
 */
function showNotification(message, type = 'info', duration = 5000) {
    // Si SweetAlert esta disponible, usarlo
    if (typeof Swal !== 'undefined') {
        const icons = {
            success: 'success',
            error: 'error',
            warning: 'warning',
            info: 'info'
        };
        
        Swal.fire({
            title: message,
            icon: icons[type] || 'info',
            timer: duration,
            showConfirmButton: false,
            toast: true,
            position: 'top-end'
        });
    } else {
        // Fallback: notificacion simple
        console.log(`[${type.toUpperCase()}] ${message}`);
        
        // Crear notificacion HTML simple
        const notification = document.createElement('div');
        notification.className = `alert alert-${type === 'error' ? 'danger' : type} alert-dismissible fade show position-fixed`;
        notification.style.top = '20px';
        notification.style.right = '20px';
        notification.style.zIndex = '9999';
        notification.style.maxWidth = '400px';
        notification.innerHTML = `
            ${message}
            <button type="button" class="close" data-dismiss="alert">
                <span>&times;</span>
            </button>
        `;
        
        document.body.appendChild(notification);
        
        // Auto-remover despues de la duracion especificada
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, duration);
    }
}

/**
 * Mostrar loading state
 * @param {boolean} show - Mostrar u ocultar loading
 * @param {string} message - Mensaje opcional
 */
function showLoading(show = true, message = 'Procesando...') {
    let loader = document.getElementById('global-loader');
    
    if (show) {
        if (!loader) {
            loader = document.createElement('div');
            loader.id = 'global-loader';
            loader.className = 'loading-overlay';
            loader.innerHTML = `
                <div class="loading-content">
                    <div class="pokeball-loader"></div>
                    <p>${message}</p>
                </div>
            `;
            document.body.appendChild(loader);
        }
        loader.style.display = 'flex';
    } else {
        if (loader) {
            loader.style.display = 'none';
        }
    }
}

/**
 * Confirmar accion del usuario
 * @param {string} message - Mensaje de confirmacion
 * @param {Function} callback - Funcion a ejecutar si confirma
 * @param {string} confirmText - Texto del boton confirmar
 */
function confirmAction(message, callback, confirmText = 'Confirmar') {
    if (typeof Swal !== 'undefined') {
        Swal.fire({
            title: '¿Está seguro?',
            text: message,
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: confirmText,
            cancelButtonText: 'Cancelar',
            confirmButtonColor: '#6366f1',
            cancelButtonColor: '#ef4444'
        }).then((result) => {
            if (result.isConfirmed && typeof callback === 'function') {
                callback();
            }
        });
    } else {
        // Fallback: confirm nativo
        if (confirm(message)) {
            if (typeof callback === 'function') {
                callback();
            }
        }
    }
}

/* =========================================
   8. EVENTOS GLOBALES Y INICIALIZACION
   ========================================= */

/**
 * Inicializar funcionalidades comunes cuando el DOM esta listo
 */
document.addEventListener('DOMContentLoaded', function() {
    if (PokemonBankATM.debug) {
        console.log('🎮 Pokémon Bank ATM v' + PokemonBankATM.version + ' iniciado');
    }
    
    // Actualizar actividad en cualquier interaccion
    document.addEventListener('click', updateLastActivity);
    document.addEventListener('keypress', updateLastActivity);
    document.addEventListener('touchstart', updateLastActivity);
    
    // Verificar sesion periodicamente (cada minuto)
    setInterval(function() {
        if (window.location.pathname !== '/login.html' && 
            window.location.pathname !== '/index.html') {
            if (!isSessionValid()) {
                showNotification('Su sesión ha expirado', 'warning');
                setTimeout(logout, 2000);
            }
        }
    }, 60000); // 1 minuto
    
    // Manejar visibilidad de la pagina (para pausar/reanudar timers)
    document.addEventListener('visibilitychange', function() {
        if (!document.hidden) {
            updateLastActivity();
        }
    });
    
    // Animaciones de entrada para elementos con clase .animate-on-scroll
    const observerCallback = function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in-up');
            }
        });
    };
    
    const observer = new IntersectionObserver(observerCallback, {
        threshold: 0.1
    });
    
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });
});

/**
 * Manejar errores JavaScript globales
 */
window.addEventListener('error', function(event) {
    if (PokemonBankATM.debug) {
        console.error('Error JavaScript:', event.error);
        showNotification('Ha ocurrido un error inesperado', 'error');
    }
});

/* =========================================
   9. UTILIDADES ADICIONALES
   ========================================= */

/**
 * Generar ID unico
 * @return {string} - ID único
 */
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

/**
 * Debounce function para optimizar eventos
 * @param {Function} func - Funcion a ejecutar
 * @param {number} wait - Tiempo de espera en ms
 * @return {Function} - Funcion debounced
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Throttle function para limitar ejecuciones
 * @param {Function} func - Funcion a ejecutar
 * @param {number} limit - Limite en ms
 * @return {Function} - Funcion throttled
 */
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/* =========================================
   10. EXPORTAR FUNCIONES GLOBALES
   ========================================= */

// Hacer funciones disponibles globalmente
window.PokemonBankATM = PokemonBankATM;
window.formatCurrency = formatCurrency;
window.formatDate = formatDate;
window.formatDateTime = formatDateTime;
window.formatTime = formatTime;
window.formatAccountNumber = formatAccountNumber;
window.validatePIN = validatePIN;
window.validateAmount = validateAmount;
window.getUserData = getUserData;
window.getTransactions = getTransactions;
window.getUserStats = getUserStats;
window.navigateTo = navigateTo;
window.getNavigationData = getNavigationData;
window.goBack = goBack;
window.logout = logout;
window.startSession = startSession;
window.isSessionValid = isSessionValid;
window.requireAuth = requireAuth;
window.showNotification = showNotification;
window.showLoading = showLoading;
window.confirmAction = confirmAction;
window.generateId = generateId;
window.debounce = debounce;
window.throttle = throttle;