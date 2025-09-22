// Configurações do Dashboard Financeiro
const CONFIG = {
    // Configurações gerais
    app: {
        name: 'FinControl',
        version: '1.0.0',
        description: 'Dashboard Financeiro para Controladoria',
        author: 'FinControl Team'
    },

    // Configurações de API
    api: {
        baseUrl: '/api',
        timeout: 10000,
        retryAttempts: 3,
        endpoints: {
            kpis: '/kpis',
            transactions: '/transactions',
            charts: '/charts',
            alerts: '/alerts',
            export: '/export'
        }
    },

    // Configurações de dados
    data: {
        refreshInterval: 30000, // 30 segundos
        maxRetries: 3,
        cacheTimeout: 300000, // 5 minutos
        mockData: true // true para dados simulados, false para API real
    },

    // Configurações de gráficos
    charts: {
        defaultType: 'line',
        animation: true,
        responsive: true,
        maintainAspectRatio: false,
        colors: {
            primary: '#2563eb',
            success: '#10b981',
            warning: '#f59e0b',
            error: '#ef4444',
            info: '#06b6d4',
            secondary: '#64748b'
        },
        gradientColors: {
            revenue: ['#10b981', 'rgba(16, 185, 129, 0.1)'],
            expenses: ['#ef4444', 'rgba(239, 68, 68, 0.1)'],
            profit: ['#2563eb', 'rgba(37, 99, 235, 0.1)'],
            margin: ['#06b6d4', 'rgba(6, 182, 212, 0.1)']
        }
    },

    // Configurações de notificações
    notifications: {
        position: 'top-right',
        duration: 5000,
        maxVisible: 5,
        types: {
            success: {
                icon: 'check-circle',
                color: '#10b981'
            },
            error: {
                icon: 'exclamation-circle',
                color: '#ef4444'
            },
            warning: {
                icon: 'exclamation-triangle',
                color: '#f59e0b'
            },
            info: {
                icon: 'info-circle',
                color: '#06b6d4'
            }
        }
    },

    // Configurações de alertas
    alerts: {
        checkInterval: 30000, // 30 segundos
        thresholds: {
            lowMargin: 20, // Margem abaixo de 20%
            highExpenses: 90, // Despesas acima de 90% do orçamento
            negativeCashFlow: 0, // Fluxo de caixa negativo
            highVariance: 15 // Variação acima de 15%
        },
        autoRefresh: true,
        soundEnabled: false
    },

    // Configurações de exportação
    export: {
        formats: ['excel', 'pdf', 'csv'],
        defaultFormat: 'excel',
        includeCharts: true,
        includeData: true,
        dateRange: 'month',
        filename: 'dashboard-export-{date}'
    },

    // Configurações de UI
    ui: {
        theme: 'light', // light, dark, auto
        sidebarCollapsed: false,
        animations: true,
        compactMode: false,
        language: 'pt-BR',
        currency: 'BRL',
        dateFormat: 'DD/MM/YYYY',
        numberFormat: {
            decimals: 2,
            thousandsSeparator: '.',
            decimalSeparator: ','
        }
    },

    // Configurações de responsividade
    responsive: {
        breakpoints: {
            mobile: 768,
            tablet: 1024,
            desktop: 1200
        },
        sidebarBehavior: {
            mobile: 'overlay',
            tablet: 'collapsible',
            desktop: 'fixed'
        }
    },

    // Configurações de segurança
    security: {
        enableAuth: false,
        sessionTimeout: 3600000, // 1 hora
        maxLoginAttempts: 5,
        passwordMinLength: 8
    },

    // Configurações de performance
    performance: {
        lazyLoading: true,
        imageOptimization: true,
        bundleOptimization: true,
        cacheStrategy: 'aggressive',
        preloadCritical: true
    },

    // Configurações de debug
    debug: {
        enabled: false,
        logLevel: 'info', // debug, info, warn, error
        showPerformance: false,
        mockApiDelay: 1000 // Delay simulado para API
    }
};

// Configurações específicas por ambiente
const ENV_CONFIG = {
    development: {
        ...CONFIG,
        debug: {
            enabled: true,
            logLevel: 'debug',
            showPerformance: true,
            mockApiDelay: 500
        },
        data: {
            ...CONFIG.data,
            refreshInterval: 10000,
            mockData: true
        }
    },
    
    production: {
        ...CONFIG,
        debug: {
            enabled: false,
            logLevel: 'error',
            showPerformance: false,
            mockApiDelay: 0
        },
        data: {
            ...CONFIG.data,
            refreshInterval: 60000,
            mockData: false
        },
        performance: {
            ...CONFIG.performance,
            lazyLoading: true,
            imageOptimization: true,
            bundleOptimization: true
        }
    }
};

// Detectar ambiente
const getEnvironment = () => {
    const hostname = window.location.hostname;
    if (hostname === 'localhost' || hostname === '127.0.0.1') {
        return 'development';
    }
    return 'production';
};

// Exportar configuração baseada no ambiente
const getConfig = () => {
    const env = getEnvironment();
    return ENV_CONFIG[env] || CONFIG;
};

// Utilitários de configuração
const configUtils = {
    // Obter configuração
    get: (path) => {
        const config = getConfig();
        return path.split('.').reduce((obj, key) => obj?.[key], config);
    },

    // Definir configuração
    set: (path, value) => {
        const config = getConfig();
        const keys = path.split('.');
        const lastKey = keys.pop();
        const target = keys.reduce((obj, key) => obj[key] = obj[key] || {}, config);
        target[lastKey] = value;
    },

    // Verificar se está em desenvolvimento
    isDevelopment: () => getEnvironment() === 'development',

    // Verificar se está em produção
    isProduction: () => getEnvironment() === 'production',

    // Obter URL completa da API
    getApiUrl: (endpoint) => {
        const config = getConfig();
        const baseUrl = config.api.baseUrl;
        const endpointPath = config.api.endpoints[endpoint] || endpoint;
        return `${baseUrl}${endpointPath}`;
    },

    // Formatar moeda
    formatCurrency: (value) => {
        const config = getConfig();
        const { decimals, thousandsSeparator, decimalSeparator } = config.ui.numberFormat;
        
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: config.ui.currency,
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals
        }).format(value);
    },

    // Formatar número
    formatNumber: (value, decimals = null) => {
        const config = getConfig();
        const { decimals: defaultDecimals, thousandsSeparator, decimalSeparator } = config.ui.numberFormat;
        
        return new Intl.NumberFormat('pt-BR', {
            minimumFractionDigits: decimals || defaultDecimals,
            maximumFractionDigits: decimals || defaultDecimals
        }).format(value);
    },

    // Formatar data
    formatDate: (date) => {
        const config = getConfig();
        const format = config.ui.dateFormat;
        
        const dateObj = new Date(date);
        
        if (format === 'DD/MM/YYYY') {
            return dateObj.toLocaleDateString('pt-BR');
        } else if (format === 'MM/DD/YYYY') {
            return dateObj.toLocaleDateString('en-US');
        } else if (format === 'YYYY-MM-DD') {
            return dateObj.toISOString().split('T')[0];
        }
        
        return dateObj.toLocaleDateString('pt-BR');
    },

    // Log com nível configurado
    log: (level, message, data = null) => {
        const config = getConfig();
        if (!config.debug.enabled) return;
        
        const levels = { debug: 0, info: 1, warn: 2, error: 3 };
        const currentLevel = levels[config.debug.logLevel] || 1;
        const messageLevel = levels[level] || 1;
        
        if (messageLevel >= currentLevel) {
            const timestamp = new Date().toISOString();
            const prefix = `[${timestamp}] [${level.toUpperCase()}]`;
            
            if (data) {
                console[level](prefix, message, data);
            } else {
                console[level](prefix, message);
            }
        }
    }
};

// Exportar para uso global
window.CONFIG = getConfig();
window.configUtils = configUtils;

// Log de inicialização
configUtils.log('info', 'Configurações carregadas', {
    environment: getEnvironment(),
    version: CONFIG.app.version,
    debug: CONFIG.debug.enabled
});

// Exportar também como módulo ES6 se disponível
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        CONFIG,
        getConfig,
        configUtils,
        getEnvironment
    };
}
