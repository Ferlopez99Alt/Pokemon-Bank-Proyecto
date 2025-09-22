/* =========================================
   POKEMON BANK ATM - SAMPLE DATA
   Datos de prueba del usuario Ash Ketchum
   ========================================= */

/**
 * Datos del usuario de prueba
 * Incluye información personal, transacciones y estadísticas
 */
const userData = {
    // =========================================
    // INFORMACIÓN PERSONAL DEL USUARIO
    // =========================================
    user: {
        name: "Ash Ketchum",
        accountNumber: "1234-5678-9012",
        pin: "1234", // En producción esto estaría encriptado
        balance: 25750.00,
        lastLogin: "2025-09-18T14:30:00Z",
        accountType: "Cuenta de Ahorros Pokémon",
        customerSince: "2020-04-01",
        status: "active",
        phone: "+503 7890-1234",
        email: "ash.ketchum@pokemonbank.com",
        address: {
            street: "123 Pallet Town Ave",
            city: "Kanto City",
            country: "Pokémon World",
            zipCode: "12345"
        },
        preferences: {
            language: "es",
            currency: "USD",
            notifications: true,
            newsletter: true
        }
    },

    // =========================================
    // HISTORIAL DE TRANSACCIONES (Para historial.html)
    // =========================================
    transactions: [
        {
            id: 1,
            date: "2025-09-18",
            time: "14:30",
            type: "deposit",
            description: "Depósito en efectivo",
            location: "Sucursal Centro Pokémon",
            reference: "DEP-20250918-001",
            amount: +1500.00,
            balance: 25750.00,
            status: "completed",
            category: "deposit"
        },
        {
            id: 2,
            date: "2025-09-17",
            time: "10:15",
            type: "withdrawal",
            description: "Retiro de efectivo",
            location: "ATM Plaza Kanto",
            reference: "WTH-20250917-002",
            amount: -800.00,
            balance: 24250.00,
            status: "completed",
            category: "withdrawal"
        },
        {
            id: 3,
            date: "2025-09-16",
            time: "16:45",
            type: "payment",
            description: "Pago Energía Eléctrica",
            location: "ATM Centro Johto",
            reference: "PAY-ELEC-789456123",
            amount: -165.75,
            balance: 25050.00,
            status: "completed",
            category: "utilities",
            serviceProvider: "Empresa Eléctrica Kanto",
            serviceAccount: "789456123"
        },
        {
            id: 4,
            date: "2025-09-15",
            time: "09:20",
            type: "inquiry",
            description: "Consulta de saldo",
            location: "ATM Centro Comercial Indigo",
            reference: "INQ-20250915-004",
            amount: 0.00,
            balance: 25215.75,
            status: "completed",
            category: "inquiry"
        },
        {
            id: 5,
            date: "2025-09-14",
            time: "18:30",
            type: "payment",
            description: "Pago Internet",
            location: "ATM Sucursal Norte",
            reference: "PAY-INT-456789012",
            amount: -89.99,
            balance: 25215.75,
            status: "completed",
            category: "utilities",
            serviceProvider: "Pokénet Internet",
            serviceAccount: "456789012"
        },
        {
            id: 6,
            date: "2025-09-13",
            time: "11:45",
            type: "deposit",
            description: "Transferencia recibida",
            location: "Transfer Automático",
            reference: "TRF-20250913-006",
            amount: +2500.00,
            balance: 25305.74,
            status: "completed",
            category: "transfer",
            sender: "Brock Harrison"
        },
        {
            id: 7,
            date: "2025-09-12",
            time: "14:20",
            type: "withdrawal",
            description: "Retiro de efectivo",
            location: "ATM Cerulean City",
            reference: "WTH-20250912-007",
            amount: -400.00,
            balance: 22805.74,
            status: "completed",
            category: "withdrawal"
        },
        {
            id: 8,
            date: "2025-09-11",
            time: "13:15",
            type: "payment",
            description: "Pago Agua Potable",
            location: "ATM Lavender Town",
            reference: "PAY-WAT-234567890",
            amount: -45.50,
            balance: 23205.74,
            status: "completed",
            category: "utilities",
            serviceProvider: "Aguas de Kanto S.A.",
            serviceAccount: "234567890"
        },
        {
            id: 9,
            date: "2025-09-10",
            time: "08:30",
            type: "deposit",
            description: "Depósito en cheque",
            location: "Sucursal Viridian",
            reference: "DEP-CHK-20250910-009",
            amount: +1750.00,
            balance: 23251.24,
            status: "completed",
            category: "deposit",
            checkNumber: "001234567"
        },
        {
            id: 10,
            date: "2025-09-09",
            time: "17:00",
            type: "payment",
            description: "Pago Telefonía Móvil",
            location: "ATM Saffron City",
            reference: "PAY-TEL-345678901",
            amount: -55.00,
            balance: 21501.24,
            status: "completed",
            category: "utilities",
            serviceProvider: "Poké Mobile",
            serviceAccount: "345678901"
        },
        {
            id: 11,
            date: "2025-09-08",
            time: "12:45",
            type: "inquiry",
            description: "Consulta de saldo",
            location: "ATM Pewter City",
            reference: "INQ-20250908-011",
            amount: 0.00,
            balance: 21556.24,
            status: "completed",
            category: "inquiry"
        },
        {
            id: 12,
            date: "2025-09-07",
            time: "15:30",
            type: "withdrawal",
            description: "Retiro de efectivo",
            location: "ATM Route 1",
            reference: "WTH-20250907-012",
            amount: -300.00,
            balance: 21556.24,
            status: "completed",
            category: "withdrawal"
        },
        {
            id: 13,
            date: "2025-09-06",
            time: "10:00",
            type: "deposit",
            description: "Depósito salario",
            location: "Transferencia Automática",
            reference: "SAL-20250906-013",
            amount: +3200.00,
            balance: 21856.24,
            status: "completed",
            category: "salary",
            employer: "Liga Pokémon Kanto"
        },
        {
            id: 14,
            date: "2025-09-05",
            time: "14:15",
            type: "payment",
            description: "Pago Energía Eléctrica",
            location: "ATM Celadon City",
            reference: "PAY-ELEC-567890123",
            amount: -180.25,
            balance: 18656.24,
            status: "completed",
            category: "utilities",
            serviceProvider: "Empresa Eléctrica Kanto",
            serviceAccount: "567890123"
        },
        {
            id: 15,
            date: "2025-09-04",
            time: "09:45",
            type: "withdrawal",
            description: "Retiro de efectivo",
            location: "ATM Fuchsia City",
            reference: "WTH-20250904-015",
            amount: -600.00,
            balance: 18836.49,
            status: "completed",
            category: "withdrawal"
        },
        {
            id: 16,
            date: "2025-09-03",
            time: "16:20",
            type: "deposit",
            description: "Depósito en efectivo",
            location: "Sucursal Cinnabar",
            reference: "DEP-20250903-016",
            amount: +850.00,
            balance: 19436.49,
            status: "completed",
            category: "deposit"
        },
        {
            id: 17,
            date: "2025-09-02",
            time: "11:30",
            type: "payment",
            description: "Pago Internet",
            location: "ATM Vermilion Port",
            reference: "PAY-INT-678901234",
            amount: -89.99,
            balance: 18586.49,
            status: "completed",
            category: "utilities",
            serviceProvider: "Pokénet Internet",
            serviceAccount: "678901234"
        },
        {
            id: 18,
            date: "2025-09-01",
            time: "13:00",
            type: "inquiry",
            description: "Consulta de saldo",
            location: "ATM Power Plant",
            reference: "INQ-20250901-018",
            amount: 0.00,
            balance: 18676.48,
            status: "completed",
            category: "inquiry"
        },
        {
            id: 19,
            date: "2025-08-31",
            time: "19:15",
            type: "deposit",
            description: "Transferencia recibida",
            location: "Transfer Automático",
            reference: "TRF-20250831-019",
            amount: +1200.00,
            balance: 18676.48,
            status: "completed",
            category: "transfer",
            sender: "Misty Waterflower"
        },
        {
            id: 20,
            date: "2025-08-30",
            time: "07:45",
            type: "withdrawal",
            description: "Retiro de efectivo",
            location: "ATM Victory Road",
            reference: "WTH-20250830-020",
            amount: -500.00,
            balance: 17476.48,
            status: "completed",
            category: "withdrawal"
        }
    ],

    // =========================================
    // ESTADÍSTICAS MENSUALES (Para reportes.html)
    // =========================================
    monthlyStats: {
        currentMonth: {
            deposits: 8750.00,
            withdrawals: 2600.00,
            payments: 570.49,
            inquiries: 3,
            totalTransactions: 20,
            netChange: +5579.51
        },
        lastMonth: {
            deposits: 7200.00,
            withdrawals: 2100.00,
            payments: 495.75,
            inquiries: 5,
            totalTransactions: 18,
            netChange: +4604.25
        },
        yearToDate: {
            deposits: 52340.00,
            withdrawals: 18750.00,
            payments: 4285.50,
            inquiries: 28,
            totalTransactions: 156,
            netChange: +29304.50
        }
    },

    // =========================================
    // DATOS PARA GRÁFICOS (Chart.js)
    // =========================================
    chartData: {
        // Distribución por tipo de transacción
        transactionTypes: {
            labels: ['Depósitos', 'Retiros', 'Pagos de Servicios', 'Consultas'],
            datasets: [{
                data: [45, 30, 20, 5],
                backgroundColor: [
                    '#10B981', // Verde para depósitos
                    '#EF4444', // Rojo para retiros  
                    '#F59E0B', // Amarillo para pagos
                    '#06B6D4'  // Cyan para consultas
                ],
                borderWidth: 2,
                borderColor: '#ffffff'
            }]
        },

        // Movimientos mensuales (últimos 6 meses)
        monthlyMovements: {
            labels: ['Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre'],
            datasets: [
                {
                    label: 'Depósitos',
                    data: [4500, 5200, 6800, 5900, 7200, 7200, 8750],
                    borderColor: '#10B981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    tension: 0.4,
                    fill: true
                },
                {
                    label: 'Retiros',
                    data: [2100, 1800, 2400, 2200, 2800, 2100, 2600],
                    borderColor: '#EF4444',
                    backgroundColor: 'rgba(239, 68, 68, 0.1)',
                    tension: 0.4,
                    fill: true
                }
            ]
        },

        // Evolución del saldo (últimos 30 días)
        balanceHistory: {
            labels: [], // Se generará dinámicamente
            datasets: [{
                label: 'Saldo de Cuenta',
                data: [], // Se calculará basado en transacciones
                borderColor: '#6366F1',
                backgroundColor: 'rgba(99, 102, 241, 0.1)',
                tension: 0.4,
                fill: true,
                pointBackgroundColor: '#6366F1',
                pointBorderColor: '#ffffff',
                pointBorderWidth: 2,
                pointRadius: 4
            }]
        }
    },

    // =========================================
    // CONFIGURACIÓN DE SERVICIOS DE PAGO
    // =========================================
    paymentServices: {
        electricity: [
            {
                name: "Empresa Eléctrica Kanto",
                code: "EEK",
                minAmount: 10.00,
                maxAmount: 1000.00,
                fee: 2.50,
                accountFormat: "###-###-###"
            },
            {
                name: "Servicios Eléctricos Johto",
                code: "SEJ", 
                minAmount: 15.00,
                maxAmount: 800.00,
                fee: 2.00,
                accountFormat: "####-####-##"
            }
        ],
        water: [
            {
                name: "Aguas de Kanto S.A.",
                code: "AKS",
                minAmount: 5.00,
                maxAmount: 500.00,
                fee: 1.50,
                accountFormat: "########"
            },
            {
                name: "Hidro Johto",
                code: "HJO",
                minAmount: 8.00,
                maxAmount: 400.00,
                fee: 1.75,
                accountFormat: "###-###-###"
            }
        ],
        internet: [
            {
                name: "Pokénet Internet",
                code: "PKN",
                minAmount: 20.00,
                maxAmount: 200.00,
                fee: 1.00,
                accountFormat: "#########"
            },
            {
                name: "Team Rocket Communications",
                code: "TRC",
                minAmount: 25.00,
                maxAmount: 150.00,
                fee: 1.25,
                accountFormat: "TR-######"
            }
        ],
        phone: [
            {
                name: "Poké Mobile",
                code: "PMB",
                minAmount: 10.00,
                maxAmount: 300.00,
                fee: 1.00,
                accountFormat: "####-####"
            },
            {
                name: "Silph Telecom",
                code: "STC",
                minAmount: 15.00,
                maxAmount: 250.00,
                fee: 0.75,
                accountFormat: "###-###-####"
            }
        ]
    },

    // =========================================
    // LÍMITES DE TRANSACCIONES
    // =========================================
    transactionLimits: {
        deposit: {
            min: 10.00,
            max: 10000.00,
            dailyMax: 25000.00,
            monthlyMax: 100000.00
        },
        withdrawal: {
            min: 20.00,
            max: 2000.00,
            dailyMax: 3000.00,
            monthlyMax: 50000.00
        },
        payment: {
            min: 5.00,
            max: 5000.00,
            dailyMax: 10000.00,
            monthlyMax: 30000.00
        }
    },

    // =========================================
    // CONFIGURACIÓN DEL SISTEMA
    // =========================================
    systemConfig: {
        maintenanceMode: false,
        availableHours: {
            start: "05:00",
            end: "23:59"
        },
        supportPhone: "+503 2XXX-XXXX",
        supportEmail: "soporte@pokemonbank.com",
        emergencyNumber: "911",
        version: "2.1.4",
        lastUpdate: "2025-09-18"
    }
};

// =========================================
// FUNCIONES DE UTILIDAD PARA LOS DATOS
// =========================================

/**
 * Obtener transacciones filtradas
 * @param {Object} filters - Filtros a aplicar
 * @return {Array} Array de transacciones filtradas
 */
userData.getFilteredTransactions = function(filters = {}) {
    let transactions = [...this.transactions];
    
    // Filtrar por tipo
    if (filters.type && filters.type !== 'all') {
        transactions = transactions.filter(t => t.type === filters.type);
    }
    
    // Filtrar por categoría
    if (filters.category && filters.category !== 'all') {
        transactions = transactions.filter(t => t.category === filters.category);
    }
    
    // Filtrar por fecha desde
    if (filters.dateFrom) {
        const fromDate = new Date(filters.dateFrom);
        transactions = transactions.filter(t => new Date(t.date) >= fromDate);
    }
    
    // Filtrar por fecha hasta
    if (filters.dateTo) {
        const toDate = new Date(filters.dateTo);
        transactions = transactions.filter(t => new Date(t.date) <= toDate);
    }
    
    // Filtrar por monto mínimo
    if (filters.minAmount) {
        transactions = transactions.filter(t => Math.abs(t.amount) >= filters.minAmount);
    }
    
    // Filtrar por monto máximo
    if (filters.maxAmount) {
        transactions = transactions.filter(t => Math.abs(t.amount) <= filters.maxAmount);
    }
    
    // Filtrar por texto de búsqueda
    if (filters.search) {
        const searchTerm = filters.search.toLowerCase();
        transactions = transactions.filter(t => 
            t.description.toLowerCase().includes(searchTerm) ||
            t.location.toLowerCase().includes(searchTerm) ||
            t.reference.toLowerCase().includes(searchTerm)
        );
    }
    
    // Ordenar por fecha (más reciente primero)
    transactions.sort((a, b) => {
        const dateA = new Date(a.date + 'T' + a.time);
        const dateB = new Date(b.date + 'T' + b.time);
        return dateB - dateA;
    });
    
    // Limitar resultados si se especifica
    if (filters.limit) {
        transactions = transactions.slice(0, filters.limit);
    }
    
    return transactions;
};

/**
 * Calcular estadísticas de transacciones
 * @param {Array} transactions - Array de transacciones
 * @return {Object} Objeto con estadísticas calculadas
 */
userData.calculateStats = function(transactions = this.transactions) {
    const stats = {
        total: transactions.length,
        deposits: 0,
        withdrawals: 0,
        payments: 0,
        inquiries: 0,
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
        amounts.push(absAmount);
        
        switch (transaction.type) {
            case 'deposit':
                stats.deposits++;
                stats.depositAmount += absAmount;
                totalAmount += absAmount;
                break;
            case 'withdrawal':
                stats.withdrawals++;
                stats.withdrawalAmount += absAmount;
                totalAmount += absAmount;
                break;
            case 'payment':
                stats.payments++;
                stats.paymentAmount += absAmount;
                totalAmount += absAmount;
                break;
            case 'inquiry':
                stats.inquiries++;
                break;
        }
    });
    
    if (amounts.length > 0) {
        stats.avgTransaction = totalAmount / amounts.length;
        stats.maxTransaction = Math.max(...amounts);
        stats.minTransaction = Math.min(...amounts.filter(a => a > 0));
    }
    
    return stats;
};

/**
 * Generar datos para gráfico de balance histórico
 * @param {number} days - Número de días hacia atrás
 * @return {Object} Datos formateados para Chart.js
 */
userData.generateBalanceChart = function(days = 30) {
    const chartData = {
        labels: [],
        datasets: [{
            label: 'Saldo de Cuenta',
            data: [],
            borderColor: '#6366F1',
            backgroundColor: 'rgba(99, 102, 241, 0.1)',
            tension: 0.4,
            fill: true
        }]
    };
    
    const today = new Date();
    let currentBalance = this.user.balance;
    
    // Crear array de fechas y calcular saldo hacia atrás
    for (let i = 0; i < days; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() - i);
        
        const dateStr = date.toISOString().split('T')[0];
        chartData.labels.unshift(dateStr);
        
        // Encontrar transacciones de ese día y ajustar saldo
        const dayTransactions = this.transactions.filter(t => t.date === dateStr);
        dayTransactions.forEach(transaction => {
            if (i > 0) { // No ajustar el saldo actual (día 0)
                currentBalance -= transaction.amount;
            }
        });
        
        chartData.datasets[0].data.unshift(currentBalance);
    }
    
    return chartData;
};

// Hacer userData disponible globalmente
window.userData = userData;

// Debug info
if (typeof console !== 'undefined') {
    console.log('📊 Sample data cargado:', {
        usuario: userData.user.name,
        transacciones: userData.transactions.length,
        saldo: userData.user.balance
    });
}