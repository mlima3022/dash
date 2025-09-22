// Dashboard JavaScript - FinControl
class Dashboard {
    constructor() {
        this.charts = {};
        this.currentDateRange = 'today';
        this.data = this.generateMockData();
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.initializeCharts();
        this.loadDashboardData();
        this.setupNotifications();
        this.setupAlerts();
        this.updateTime();
        
        // Update time every minute
        setInterval(() => this.updateTime(), 60000);
    }

    setupEventListeners() {
        // Sidebar toggle
        const sidebarToggle = document.getElementById('sidebarToggle');
        const sidebar = document.querySelector('.sidebar');
        
        if (sidebarToggle) {
            sidebarToggle.addEventListener('click', () => {
                sidebar.classList.toggle('active');
            });
        }

        // Date range picker
        const dateButtons = document.querySelectorAll('.date-btn');
        dateButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                dateButtons.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.currentDateRange = e.target.dataset.range;
                this.updateDashboardData();
            });
        });

        // Navigation
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
                this.handleNavigation(link.getAttribute('href'));
            });
        });

        // Export functionality
        const exportBtn = document.getElementById('exportBtn');
        const modalOverlay = document.getElementById('modalOverlay');
        const closeModal = document.getElementById('closeModal');
        const confirmExport = document.getElementById('confirmExport');
        const cancelExport = document.getElementById('cancelExport');

        if (exportBtn) {
            exportBtn.addEventListener('click', () => {
                modalOverlay.classList.add('active');
            });
        }

        if (closeModal) {
            closeModal.addEventListener('click', () => {
                modalOverlay.classList.remove('active');
            });
        }

        if (cancelExport) {
            cancelExport.addEventListener('click', () => {
                modalOverlay.classList.remove('active');
            });
        }

        if (confirmExport) {
            confirmExport.addEventListener('click', () => {
                this.exportData();
                modalOverlay.classList.remove('active');
            });
        }

        // Notification panel
        const notificationBtn = document.getElementById('notificationBtn');
        const notificationPanel = document.getElementById('notificationPanel');
        const closeNotifications = document.getElementById('closeNotifications');

        if (notificationBtn) {
            notificationBtn.addEventListener('click', () => {
                notificationPanel.classList.toggle('active');
            });
        }

        if (closeNotifications) {
            closeNotifications.addEventListener('click', () => {
                notificationPanel.classList.remove('active');
            });
        }

        // Refresh button
        const refreshBtn = document.getElementById('refreshBtn');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', () => {
                this.refreshData();
            });
        }

        // Chart type buttons
        const chartButtons = document.querySelectorAll('.chart-btn');
        chartButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const chartContainer = e.target.closest('.chart-card');
                const chartId = chartContainer.querySelector('canvas').id;
                const chartType = e.target.dataset.chart;
                
                chartContainer.querySelectorAll('.chart-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                
                this.updateChartType(chartId, chartType);
            });
        });

        // Close modals when clicking outside
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal-overlay')) {
                modalOverlay.classList.remove('active');
            }
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey || e.metaKey) {
                switch(e.key) {
                    case 'r':
                        e.preventDefault();
                        this.refreshData();
                        break;
                    case 'e':
                        e.preventDefault();
                        modalOverlay.classList.add('active');
                        break;
                }
            }
        });
    }

    generateMockData(period = 'today') {
        const baseData = this.getBaseDataForPeriod(period);
        const months = this.getMonthsForPeriod(period);
        
        return {
            period: period,
            revenue: this.generateTimeSeriesData(months, baseData.revenue.min, baseData.revenue.max),
            expenses: this.generateTimeSeriesData(months, baseData.expenses.min, baseData.expenses.max),
            cashFlow: this.generateTimeSeriesData(months, baseData.cashFlow.min, baseData.cashFlow.max),
            profitMargin: this.generateTimeSeriesData(months, baseData.profitMargin.min, baseData.profitMargin.max),
            kpis: baseData.kpis,
            expensesBreakdown: baseData.expensesBreakdown,
            transactions: this.generateTransactions(period),
            alerts: this.generateAlerts(),
            notifications: this.generateNotifications()
        };
    }

    getBaseDataForPeriod(period) {
        const dataSets = {
            today: {
                revenue: { min: 80000, max: 120000 },
                expenses: { min: 45000, max: 75000 },
                cashFlow: { min: -15000, max: 45000 },
                profitMargin: { min: 25, max: 40 },
                kpis: {
                    totalRevenue: 2847392,
                    totalExpenses: 1923847,
                    netProfit: 923545,
                    profitMargin: 32.4,
                    revenueChange: 12.5,
                    expensesChange: 8.2,
                    profitChange: 18.7,
                    marginChange: 2.1
                },
                expensesBreakdown: [
                    { category: 'Salários', value: 850000, percentage: 44.2 },
                    { category: 'Marketing', value: 320000, percentage: 16.6 },
                    { category: 'Tecnologia', value: 280000, percentage: 14.6 },
                    { category: 'Operacional', value: 250000, percentage: 13.0 },
                    { category: 'Administrativo', value: 150000, percentage: 7.8 },
                    { category: 'Outros', value: 73347, percentage: 3.8 }
                ]
            },
            week: {
                revenue: { min: 450000, max: 650000 },
                expenses: { min: 280000, max: 420000 },
                cashFlow: { min: -80000, max: 230000 },
                profitMargin: { min: 20, max: 35 },
                kpis: {
                    totalRevenue: 1989174,
                    totalExpenses: 1346693,
                    netProfit: 642481,
                    profitMargin: 32.3,
                    revenueChange: 8.7,
                    expensesChange: 12.3,
                    profitChange: 15.4,
                    marginChange: 1.8
                },
                expensesBreakdown: [
                    { category: 'Salários', value: 595000, percentage: 44.2 },
                    { category: 'Marketing', value: 224000, percentage: 16.6 },
                    { category: 'Tecnologia', value: 196000, percentage: 14.6 },
                    { category: 'Operacional', value: 175000, percentage: 13.0 },
                    { category: 'Administrativo', value: 105000, percentage: 7.8 },
                    { category: 'Outros', value: 51343, percentage: 3.8 }
                ]
            },
            month: {
                revenue: { min: 1800000, max: 2500000 },
                expenses: { min: 1100000, max: 1600000 },
                cashFlow: { min: -200000, max: 900000 },
                profitMargin: { min: 18, max: 42 },
                kpis: {
                    totalRevenue: 2847392,
                    totalExpenses: 1923847,
                    netProfit: 923545,
                    profitMargin: 32.4,
                    revenueChange: 12.5,
                    expensesChange: 8.2,
                    profitChange: 18.7,
                    marginChange: 2.1
                },
                expensesBreakdown: [
                    { category: 'Salários', value: 850000, percentage: 44.2 },
                    { category: 'Marketing', value: 320000, percentage: 16.6 },
                    { category: 'Tecnologia', value: 280000, percentage: 14.6 },
                    { category: 'Operacional', value: 250000, percentage: 13.0 },
                    { category: 'Administrativo', value: 150000, percentage: 7.8 },
                    { category: 'Outros', value: 73347, percentage: 3.8 }
                ]
            },
            quarter: {
                revenue: { min: 5500000, max: 7500000 },
                expenses: { min: 3500000, max: 4800000 },
                cashFlow: { min: -600000, max: 2700000 },
                profitMargin: { min: 15, max: 45 },
                kpis: {
                    totalRevenue: 8542176,
                    totalExpenses: 5771541,
                    netProfit: 2770635,
                    profitMargin: 32.4,
                    revenueChange: 15.2,
                    expensesChange: 11.8,
                    profitChange: 22.4,
                    marginChange: 3.2
                },
                expensesBreakdown: [
                    { category: 'Salários', value: 2550000, percentage: 44.2 },
                    { category: 'Marketing', value: 960000, percentage: 16.6 },
                    { category: 'Tecnologia', value: 840000, percentage: 14.6 },
                    { category: 'Operacional', value: 750000, percentage: 13.0 },
                    { category: 'Administrativo', value: 450000, percentage: 7.8 },
                    { category: 'Outros', value: 220041, percentage: 3.8 }
                ]
            },
            year: {
                revenue: { min: 22000000, max: 30000000 },
                expenses: { min: 14000000, max: 19000000 },
                cashFlow: { min: -2400000, max: 10800000 },
                profitMargin: { min: 12, max: 48 },
                kpis: {
                    totalRevenue: 34168704,
                    totalExpenses: 23086164,
                    netProfit: 11082540,
                    profitMargin: 32.4,
                    revenueChange: 18.7,
                    expensesChange: 14.3,
                    profitChange: 28.9,
                    marginChange: 4.1
                },
                expensesBreakdown: [
                    { category: 'Salários', value: 10200000, percentage: 44.2 },
                    { category: 'Marketing', value: 3840000, percentage: 16.6 },
                    { category: 'Tecnologia', value: 3360000, percentage: 14.6 },
                    { category: 'Operacional', value: 3000000, percentage: 13.0 },
                    { category: 'Administrativo', value: 1800000, percentage: 7.8 },
                    { category: 'Outros', value: 880164, percentage: 3.8 }
                ]
            }
        };
        
        return dataSets[period] || dataSets.today;
    }

    getMonthsForPeriod(period) {
        const monthSets = {
            today: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'],
            week: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
            month: ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4'],
            quarter: ['Mês 1', 'Mês 2', 'Mês 3'],
            year: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez']
        };
        
        return monthSets[period] || monthSets.today;
    }

    generateTimeSeriesData(labels, min, max) {
        return labels.map(label => ({
            label,
            value: Math.floor(Math.random() * (max - min + 1)) + min
        }));
    }

    generateTransactions(period = 'today') {
        const categories = ['Vendas', 'Compras', 'Serviços', 'Salários', 'Marketing', 'Tecnologia'];
        const statuses = ['Concluído', 'Pendente', 'Processando'];
        const transactions = [];

        const periodConfig = {
            today: { count: 15, amountRange: [5000, 50000], daysBack: 1 },
            week: { count: 25, amountRange: [10000, 100000], daysBack: 7 },
            month: { count: 40, amountRange: [15000, 200000], daysBack: 30 },
            quarter: { count: 60, amountRange: [25000, 500000], daysBack: 90 },
            year: { count: 100, amountRange: [50000, 1000000], daysBack: 365 }
        };

        const config = periodConfig[period] || periodConfig.today;

        for (let i = 0; i < config.count; i++) {
            const date = new Date();
            date.setDate(date.getDate() - Math.floor(Math.random() * config.daysBack));
            
            transactions.push({
                date: date.toLocaleDateString('pt-BR'),
                description: `Transação ${i + 1}`,
                category: categories[Math.floor(Math.random() * categories.length)],
                amount: Math.floor(Math.random() * (config.amountRange[1] - config.amountRange[0])) + config.amountRange[0],
                status: statuses[Math.floor(Math.random() * statuses.length)]
            });
        }

        return transactions.sort((a, b) => new Date(b.date.split('/').reverse().join('-')) - new Date(a.date.split('/').reverse().join('-')));
    }

    generateAlerts() {
        return [
            {
                type: 'warning',
                title: 'Margem de Lucro Baixa',
                message: 'A margem de lucro está abaixo do esperado para este mês.',
                time: '2 horas atrás'
            },
            {
                type: 'error',
                title: 'Despesa Excedida',
                message: 'A categoria Marketing ultrapassou o orçamento em 15%.',
                time: '4 horas atrás'
            },
            {
                type: 'info',
                title: 'Nova Transação',
                message: 'Uma nova transação foi processada com sucesso.',
                time: '6 horas atrás'
            }
        ];
    }

    generateNotifications() {
        return [
            {
                type: 'success',
                title: 'Relatório Gerado',
                message: 'O relatório mensal foi gerado com sucesso.',
                time: '1 hora atrás'
            },
            {
                type: 'info',
                title: 'Atualização Disponível',
                message: 'Nova versão do sistema disponível.',
                time: '3 horas atrás'
            },
            {
                type: 'warning',
                title: 'Backup Necessário',
                message: 'Realize o backup dos dados antes do final do dia.',
                time: '5 horas atrás'
            }
        ];
    }

    initializeCharts() {
        this.initRevenueChart();
        this.initCashFlowChart();
        this.initExpensesChart();
        this.initMarginChart();
    }

    initRevenueChart() {
        const ctx = document.getElementById('revenueChart');
        if (!ctx) return;

        const revenueData = this.data.revenue;
        const expensesData = this.data.expenses;

        this.charts.revenue = new Chart(ctx, {
            type: 'line',
            data: {
                labels: revenueData.map(d => d.label),
                datasets: [
                    {
                        label: 'Receita',
                        data: revenueData.map(d => d.value),
                        borderColor: '#10b981',
                        backgroundColor: 'rgba(16, 185, 129, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4
                    },
                    {
                        label: 'Despesas',
                        data: expensesData.map(d => d.value),
                        borderColor: '#ef4444',
                        backgroundColor: 'rgba(239, 68, 68, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return context.dataset.label + ': R$ ' + context.parsed.y.toLocaleString('pt-BR');
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return 'R$ ' + (value / 1000000).toFixed(1) + 'M';
                            }
                        }
                    }
                },
                interaction: {
                    intersect: false,
                    mode: 'index'
                }
            }
        });
    }

    initCashFlowChart() {
        const ctx = document.getElementById('cashFlowChart');
        if (!ctx) return;

        const cashFlowData = this.data.cashFlow;

        this.charts.cashFlow = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: cashFlowData.map(d => d.label),
                datasets: [{
                    label: 'Fluxo de Caixa',
                    data: cashFlowData.map(d => d.value),
                    backgroundColor: cashFlowData.map(d => d.value >= 0 ? '#10b981' : '#ef4444'),
                    borderColor: cashFlowData.map(d => d.value >= 0 ? '#059669' : '#dc2626'),
                    borderWidth: 1,
                    borderRadius: 6,
                    borderSkipped: false,
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return 'Fluxo: R$ ' + context.parsed.y.toLocaleString('pt-BR');
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return 'R$ ' + (value / 1000000).toFixed(1) + 'M';
                            }
                        }
                    }
                }
            }
        });
    }

    initExpensesChart() {
        const ctx = document.getElementById('expensesChart');
        if (!ctx) return;

        const expensesData = this.data.expensesBreakdown;

        this.charts.expenses = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: expensesData.map(d => d.category),
                datasets: [{
                    data: expensesData.map(d => d.value),
                    backgroundColor: [
                        '#ef4444',
                        '#f59e0b',
                        '#10b981',
                        '#3b82f6',
                        '#8b5cf6',
                        '#06b6d4'
                    ],
                    borderWidth: 0,
                    hoverOffset: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            usePointStyle: true
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                const percentage = expensesData[context.dataIndex].percentage;
                                return context.label + ': R$ ' + context.parsed.toLocaleString('pt-BR') + 
                                       ' (' + percentage + '%)';
                            }
                        }
                    }
                }
            }
        });
    }

    initMarginChart() {
        const ctx = document.getElementById('marginChart');
        if (!ctx) return;

        const marginData = this.data.profitMargin;

        this.charts.margin = new Chart(ctx, {
            type: 'line',
            data: {
                labels: marginData.map(d => d.label),
                datasets: [{
                    label: 'Margem (%)',
                    data: marginData.map(d => d.value),
                    borderColor: '#06b6d4',
                    backgroundColor: 'rgba(6, 182, 212, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#06b6d4',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2,
                    pointRadius: 6,
                    pointHoverRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return 'Margem: ' + context.parsed.y.toFixed(1) + '%';
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 50,
                        ticks: {
                            callback: function(value) {
                                return value + '%';
                            }
                        }
                    }
                }
            }
        });
    }

    updateChartType(chartId, type) {
        if (this.charts[chartId.replace('Chart', '')]) {
            this.charts[chartId.replace('Chart', '')].config.type = type;
            this.charts[chartId.replace('Chart', '')].update();
        }
    }

    loadDashboardData() {
        this.updateKPICards();
        this.updateTables();
        this.updateAlerts();
        this.updateNotifications();
    }

    updateKPICards() {
        // Update KPI values with animations
        const kpiCards = document.querySelectorAll('.kpi-card');
        kpiCards.forEach((card, index) => {
            setTimeout(() => {
                card.classList.add('fade-in');
            }, index * 100);
        });

        // Update KPI values based on current period data
        if (this.data && this.data.kpis) {
            this.updateKPIValues();
        }
    }

    updateKPIValues() {
        const kpis = this.data.kpis;
        
        // Update revenue card
        const revenueCard = document.querySelector('.kpi-card.revenue .kpi-value');
        const revenueChange = document.querySelector('.kpi-card.revenue .kpi-change');
        if (revenueCard) {
            revenueCard.textContent = `R$ ${kpis.totalRevenue.toLocaleString('pt-BR')}`;
        }
        if (revenueChange) {
            revenueChange.innerHTML = `<i class="fas fa-arrow-up"></i> +${kpis.revenueChange}%`;
            revenueChange.className = `kpi-change ${kpis.revenueChange >= 0 ? 'positive' : 'negative'}`;
        }

        // Update expenses card
        const expensesCard = document.querySelector('.kpi-card.expenses .kpi-value');
        const expensesChange = document.querySelector('.kpi-card.expenses .kpi-change');
        if (expensesCard) {
            expensesCard.textContent = `R$ ${kpis.totalExpenses.toLocaleString('pt-BR')}`;
        }
        if (expensesChange) {
            expensesChange.innerHTML = `<i class="fas fa-arrow-up"></i> +${kpis.expensesChange}%`;
            expensesChange.className = `kpi-change ${kpis.expensesChange >= 0 ? 'positive' : 'negative'}`;
        }

        // Update profit card
        const profitCard = document.querySelector('.kpi-card.profit .kpi-value');
        const profitChange = document.querySelector('.kpi-card.profit .kpi-change');
        if (profitCard) {
            profitCard.textContent = `R$ ${kpis.netProfit.toLocaleString('pt-BR')}`;
        }
        if (profitChange) {
            profitChange.innerHTML = `<i class="fas fa-arrow-up"></i> +${kpis.profitChange}%`;
            profitChange.className = `kpi-change ${kpis.profitChange >= 0 ? 'positive' : 'negative'}`;
        }

        // Update margin card
        const marginCard = document.querySelector('.kpi-card.margin .kpi-value');
        const marginChange = document.querySelector('.kpi-card.margin .kpi-change');
        if (marginCard) {
            marginCard.textContent = `${kpis.profitMargin}%`;
        }
        if (marginChange) {
            marginChange.innerHTML = `<i class="fas fa-arrow-up"></i> +${kpis.marginChange}%`;
            marginChange.className = `kpi-change ${kpis.marginChange >= 0 ? 'positive' : 'negative'}`;
        }
    }

    updateTables() {
        this.updateExpensesTable();
        this.updateTransactionsTable();
    }

    updateExpensesTable() {
        const tbody = document.getElementById('expensesTableBody');
        if (!tbody) return;

        tbody.innerHTML = '';
        this.data.expensesBreakdown.forEach((expense, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${expense.category}</td>
                <td>R$ ${expense.value.toLocaleString('pt-BR')}</td>
                <td>${expense.percentage}%</td>
                <td>
                    <span class="trend-indicator ${index % 2 === 0 ? 'positive' : 'negative'}">
                        <i class="fas fa-arrow-${index % 2 === 0 ? 'up' : 'down'}"></i>
                        ${index % 2 === 0 ? '+' : '-'}${(Math.random() * 5 + 1).toFixed(1)}%
                    </span>
                </td>
            `;
            tbody.appendChild(row);
        });
    }

    updateTransactionsTable() {
        const tbody = document.getElementById('transactionsTableBody');
        if (!tbody) return;

        tbody.innerHTML = '';
        this.data.transactions.forEach(transaction => {
            const row = document.createElement('tr');
            const statusClass = transaction.status === 'Concluído' ? 'success' : 
                              transaction.status === 'Pendente' ? 'warning' : 'info';
            
            row.innerHTML = `
                <td>${transaction.date}</td>
                <td>${transaction.description}</td>
                <td>${transaction.category}</td>
                <td>R$ ${transaction.amount.toLocaleString('pt-BR')}</td>
                <td>
                    <span class="status-badge ${statusClass}">${transaction.status}</span>
                </td>
            `;
            tbody.appendChild(row);
        });
    }

    updateAlerts() {
        const alertsList = document.getElementById('alertsList');
        if (!alertsList) return;

        alertsList.innerHTML = '';
        this.data.alerts.forEach(alert => {
            const alertElement = document.createElement('div');
            alertElement.className = `alert-item ${alert.type}`;
            alertElement.innerHTML = `
                <div class="alert-icon">
                    <i class="fas fa-${alert.type === 'error' ? 'exclamation-triangle' : 
                                       alert.type === 'warning' ? 'exclamation-circle' : 'info-circle'}"></i>
                </div>
                <div class="alert-content">
                    <div class="alert-title">${alert.title}</div>
                    <div class="alert-message">${alert.message}</div>
                    <div class="alert-time">${alert.time}</div>
                </div>
            `;
            alertsList.appendChild(alertElement);
        });

        // Update alert count
        const alertCount = document.getElementById('alertCount');
        if (alertCount) {
            alertCount.textContent = this.data.alerts.length;
        }
    }

    updateNotifications() {
        const notificationList = document.getElementById('notificationList');
        if (!notificationList) return;

        notificationList.innerHTML = '';
        this.data.notifications.forEach(notification => {
            const notificationElement = document.createElement('div');
            notificationElement.className = `notification-item ${notification.type}`;
            notificationElement.innerHTML = `
                <div class="notification-title">${notification.title}</div>
                <div class="notification-message">${notification.message}</div>
                <div class="notification-time">${notification.time}</div>
            `;
            notificationList.appendChild(notificationElement);
        });
    }

    updateDashboardData() {
        // Simulate data update based on date range
        this.data = this.generateMockData(this.currentDateRange);
        this.loadDashboardData();
        this.updateCharts();
        this.updateKPICards();
        
        // Show notification about data update
        const periodNames = {
            today: 'Hoje',
            week: '7 dias',
            month: '30 dias',
            quarter: 'Trimestre',
            year: 'Ano'
        };
        
        this.showNotification(`Dados atualizados para: ${periodNames[this.currentDateRange]}`, 'info');
    }

    updateCharts() {
        Object.values(this.charts).forEach(chart => {
            if (chart) {
                chart.update();
            }
        });
    }

    refreshData() {
        const refreshBtn = document.getElementById('refreshBtn');
        if (refreshBtn) {
            refreshBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Atualizando...';
            refreshBtn.disabled = true;
        }

        // Simulate API call
        setTimeout(() => {
            this.data = this.generateMockData();
            this.loadDashboardData();
            this.updateCharts();
            
            if (refreshBtn) {
                refreshBtn.innerHTML = '<i class="fas fa-sync-alt"></i> Atualizar';
                refreshBtn.disabled = false;
            }
            
            this.showNotification('Dados atualizados com sucesso!', 'success');
        }, 2000);
    }

    exportData() {
        const format = document.querySelector('input[name="format"]:checked').value;
        const dateRange = document.getElementById('exportDateRange').value;
        
        this.showNotification(`Exportando dados em formato ${format.toUpperCase()}...`, 'info');
        
        // Prepare data for export
        const exportData = this.prepareExportData(dateRange);
        
        // Export based on format
        switch(format) {
            case 'excel':
                this.exportToExcel(exportData);
                break;
            case 'csv':
                this.exportToCSV(exportData);
                break;
            case 'pdf':
                this.exportToPDF(exportData);
                break;
            default:
                this.showNotification('Formato não suportado!', 'error');
                return;
        }
        
        setTimeout(() => {
            this.showNotification('Exportação concluída!', 'success');
        }, 1000);
    }

    prepareExportData(dateRange = 'today') {
        // Generate data for the specified date range
        const dataForExport = this.generateMockData(dateRange);
        
        return {
            period: dateRange,
            periodName: this.getPeriodName(dateRange),
            kpis: dataForExport.kpis,
            revenue: dataForExport.revenue,
            expenses: dataForExport.expenses,
            cashFlow: dataForExport.cashFlow,
            profitMargin: dataForExport.profitMargin,
            expensesBreakdown: dataForExport.expensesBreakdown,
            transactions: dataForExport.transactions,
            timestamp: new Date().toISOString(),
            generatedAt: new Date().toLocaleString('pt-BR')
        };
    }

    getPeriodName(period) {
        const names = {
            today: 'Hoje',
            week: 'Última semana',
            month: 'Último mês',
            quarter: 'Último trimestre',
            year: 'Último ano'
        };
        return names[period] || 'Período selecionado';
    }

    exportToExcel(data) {
        // Create a more detailed Excel-like CSV
        const csvContent = this.createExcelCSV(data);
        this.downloadFile(csvContent, 'xlsx');
    }

    exportToCSV(data) {
        const csvContent = this.convertToCSV(data);
        this.downloadFile(csvContent, 'csv');
    }

    exportToPDF(data) {
        // Create HTML content for PDF
        const htmlContent = this.createPDFHTML(data);
        
        // Open in new window for printing/saving as PDF
        const printWindow = window.open('', '_blank');
        printWindow.document.write(htmlContent);
        printWindow.document.close();
        
        // Auto-print after content loads
        printWindow.onload = function() {
            printWindow.print();
        };
    }

    createExcelCSV(data) {
        let csv = '';
        
        // Header
        csv += `Relatório Financeiro - ${data.periodName}\n`;
        csv += `Gerado em: ${data.generatedAt}\n\n`;
        
        // KPIs Section
        csv += 'INDICADORES PRINCIPAIS\n';
        csv += 'Métrica,Valor,Variação\n';
        csv += `Receita Total,R$ ${data.kpis.totalRevenue.toLocaleString('pt-BR')},+${data.kpis.revenueChange}%\n`;
        csv += `Despesas Totais,R$ ${data.kpis.totalExpenses.toLocaleString('pt-BR')},+${data.kpis.expensesChange}%\n`;
        csv += `Lucro Líquido,R$ ${data.kpis.netProfit.toLocaleString('pt-BR')},+${data.kpis.profitChange}%\n`;
        csv += `Margem Líquida,${data.kpis.profitMargin}%,+${data.kpis.marginChange}%\n\n`;
        
        // Revenue Time Series
        csv += 'EVOLUÇÃO DA RECEITA\n';
        csv += 'Período,Valor\n';
        data.revenue.forEach(item => {
            csv += `${item.label},R$ ${item.value.toLocaleString('pt-BR')}\n`;
        });
        csv += '\n';
        
        // Expenses Breakdown
        csv += 'DISTRIBUIÇÃO DE DESPESAS\n';
        csv += 'Categoria,Valor,Percentual\n';
        data.expensesBreakdown.forEach(item => {
            csv += `${item.category},R$ ${item.value.toLocaleString('pt-BR')},${item.percentage}%\n`;
        });
        csv += '\n';
        
        // Recent Transactions
        csv += 'TRANSAÇÕES RECENTES\n';
        csv += 'Data,Descrição,Categoria,Valor,Status\n';
        data.transactions.slice(0, 20).forEach(transaction => {
            csv += `${transaction.date},${transaction.description},${transaction.category},R$ ${transaction.amount.toLocaleString('pt-BR')},${transaction.status}\n`;
        });
        
        return csv;
    }

    convertToCSV(data) {
        let csv = '';
        
        // Simple CSV format
        csv += 'Métrica,Valor\n';
        csv += `Receita Total,R$ ${data.kpis.totalRevenue.toLocaleString('pt-BR')}\n`;
        csv += `Despesas Totais,R$ ${data.kpis.totalExpenses.toLocaleString('pt-BR')}\n`;
        csv += `Lucro Líquido,R$ ${data.kpis.netProfit.toLocaleString('pt-BR')}\n`;
        csv += `Margem Líquida,${data.kpis.profitMargin}%\n`;
        csv += `Variação Receita,+${data.kpis.revenueChange}%\n`;
        csv += `Variação Despesas,+${data.kpis.expensesChange}%\n`;
        csv += `Variação Lucro,+${data.kpis.profitChange}%\n`;
        csv += `Variação Margem,+${data.kpis.marginChange}%\n`;
        
        return csv;
    }

    createPDFHTML(data) {
        return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Relatório Financeiro - ${data.periodName}</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        .header { text-align: center; margin-bottom: 30px; }
        .header h1 { color: #2563eb; margin-bottom: 5px; }
        .header p { color: #666; }
        .section { margin-bottom: 25px; }
        .section h2 { color: #333; border-bottom: 2px solid #2563eb; padding-bottom: 5px; }
        .kpi-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; margin-bottom: 20px; }
        .kpi-card { border: 1px solid #ddd; padding: 15px; border-radius: 8px; }
        .kpi-value { font-size: 24px; font-weight: bold; color: #2563eb; }
        .kpi-label { color: #666; font-size: 14px; }
        .table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
        .table th, .table td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        .table th { background-color: #f8f9fa; }
        .positive { color: #10b981; }
        .negative { color: #ef4444; }
        .footer { margin-top: 30px; text-align: center; color: #666; font-size: 12px; }
        @media print {
            body { margin: 0; }
            .no-print { display: none; }
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>Relatório Financeiro</h1>
        <p>Período: ${data.periodName}</p>
        <p>Gerado em: ${data.generatedAt}</p>
    </div>

    <div class="section">
        <h2>Indicadores Principais</h2>
        <div class="kpi-grid">
            <div class="kpi-card">
                <div class="kpi-label">Receita Total</div>
                <div class="kpi-value">R$ ${data.kpis.totalRevenue.toLocaleString('pt-BR')}</div>
                <div class="positive">+${data.kpis.revenueChange}%</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-label">Despesas Totais</div>
                <div class="kpi-value">R$ ${data.kpis.totalExpenses.toLocaleString('pt-BR')}</div>
                <div class="negative">+${data.kpis.expensesChange}%</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-label">Lucro Líquido</div>
                <div class="kpi-value">R$ ${data.kpis.netProfit.toLocaleString('pt-BR')}</div>
                <div class="positive">+${data.kpis.profitChange}%</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-label">Margem Líquida</div>
                <div class="kpi-value">${data.kpis.profitMargin}%</div>
                <div class="positive">+${data.kpis.marginChange}%</div>
            </div>
        </div>
    </div>

    <div class="section">
        <h2>Distribuição de Despesas</h2>
        <table class="table">
            <thead>
                <tr>
                    <th>Categoria</th>
                    <th>Valor</th>
                    <th>Percentual</th>
                </tr>
            </thead>
            <tbody>
                ${data.expensesBreakdown.map(item => `
                    <tr>
                        <td>${item.category}</td>
                        <td>R$ ${item.value.toLocaleString('pt-BR')}</td>
                        <td>${item.percentage}%</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    </div>

    <div class="section">
        <h2>Transações Recentes</h2>
        <table class="table">
            <thead>
                <tr>
                    <th>Data</th>
                    <th>Descrição</th>
                    <th>Categoria</th>
                    <th>Valor</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
                ${data.transactions.slice(0, 15).map(transaction => `
                    <tr>
                        <td>${transaction.date}</td>
                        <td>${transaction.description}</td>
                        <td>${transaction.category}</td>
                        <td>R$ ${transaction.amount.toLocaleString('pt-BR')}</td>
                        <td>${transaction.status}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    </div>

    <div class="footer">
        <p>Relatório gerado automaticamente pelo Sistema FinControl</p>
        <p>Para mais informações, acesse o dashboard</p>
    </div>
</body>
</html>`;
    }

    downloadFile(content, format) {
        const timestamp = new Date().toISOString().split('T')[0];
        const filename = `dashboard-${this.currentDateRange}-${timestamp}.${format}`;
        
        const blob = new Blob([content], { 
            type: format === 'csv' || format === 'xlsx' ? 'text/csv' : 'text/html' 
        });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification-toast ${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${type === 'success' ? 'check-circle' : 
                                   type === 'error' ? 'exclamation-circle' : 
                                   type === 'warning' ? 'exclamation-triangle' : 'info-circle'}"></i>
                <span>${message}</span>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    handleNavigation(hash) {
        // Handle navigation between different dashboard sections
        const sections = document.querySelectorAll('.dashboard-section');
        sections.forEach(section => section.classList.remove('active'));
        
        // Map hash to section ID
        const sectionMap = {
            '#dashboard': 'dashboard-section',
            '#fluxo-caixa': 'fluxo-caixa-section',
            '#dre': 'dre-section',
            '#balanco': 'balanco-section',
            '#kpis': 'kpis-section',
            '#relatorios': 'relatorios-section',
            '#alertas': 'alertas-section'
        };
        
        const sectionId = sectionMap[hash];
        if (sectionId) {
            const targetSection = document.getElementById(sectionId);
            if (targetSection) {
                targetSection.classList.add('active');
                this.loadSectionData(sectionId);
            }
        }
        
        // Update page title
        const titles = {
            '#dashboard': 'Dashboard',
            '#fluxo-caixa': 'Fluxo de Caixa',
            '#dre': 'Demonstrativo de Resultados',
            '#balanco': 'Balanço Patrimonial',
            '#kpis': 'Indicadores (KPIs)',
            '#relatorios': 'Relatórios',
            '#alertas': 'Alertas'
        };
        
        const pageTitle = document.querySelector('.page-title');
        if (pageTitle && titles[hash]) {
            pageTitle.textContent = titles[hash];
        }
        
        // Close sidebar on mobile
        const sidebar = document.querySelector('.sidebar');
        if (window.innerWidth <= 1024) {
            sidebar.classList.remove('active');
        }
    }

    loadSectionData(sectionId) {
        // Load specific data for each section
        switch(sectionId) {
            case 'fluxo-caixa-section':
                this.initCashFlowProjectionChart();
                break;
            case 'dre-section':
                this.initMarginEvolutionChart();
                break;
            case 'balanco-section':
                this.initPatrimonyChart();
                break;
            case 'kpis-section':
                this.animateKPIProgressBars();
                break;
            case 'relatorios-section':
                this.setupReportActions();
                break;
            case 'alertas-section':
                this.setupAlertSettings();
                break;
        }
    }

    initCashFlowProjectionChart() {
        const ctx = document.getElementById('cashFlowProjectionChart');
        if (!ctx || this.charts.cashFlowProjection) return;

        const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'];
        const projectedData = months.map(() => Math.floor(Math.random() * 2000000) - 1000000);

        this.charts.cashFlowProjection = new Chart(ctx, {
            type: 'line',
            data: {
                labels: months,
                datasets: [{
                    label: 'Fluxo de Caixa Projetado',
                    data: projectedData,
                    borderColor: '#06b6d4',
                    backgroundColor: 'rgba(6, 182, 212, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#06b6d4',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2,
                    pointRadius: 6,
                    pointHoverRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return 'Fluxo: R$ ' + context.parsed.y.toLocaleString('pt-BR');
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        ticks: {
                            callback: function(value) {
                                return 'R$ ' + (value / 1000000).toFixed(1) + 'M';
                            }
                        }
                    }
                }
            }
        });
    }

    initMarginEvolutionChart() {
        const ctx = document.getElementById('marginEvolutionChart');
        if (!ctx || this.charts.marginEvolution) return;

        const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'];
        const marginData = months.map(() => Math.floor(Math.random() * 20) + 20);

        this.charts.marginEvolution = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: months,
                datasets: [{
                    label: 'Margem (%)',
                    data: marginData,
                    backgroundColor: '#10b981',
                    borderColor: '#059669',
                    borderWidth: 1,
                    borderRadius: 6,
                    borderSkipped: false,
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return 'Margem: ' + context.parsed.y.toFixed(1) + '%';
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 50,
                        ticks: {
                            callback: function(value) {
                                return value + '%';
                            }
                        }
                    }
                }
            }
        });
    }

    initPatrimonyChart() {
        const ctx = document.getElementById('patrimonyChart');
        if (!ctx || this.charts.patrimony) return;

        this.charts.patrimony = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Ativo Circulante', 'Ativo Não Circulante', 'Passivo Circulante', 'Passivo Não Circulante', 'Patrimônio Líquido'],
                datasets: [{
                    data: [2456789, 4567890, 1234567, 2345678, 3444434],
                    backgroundColor: [
                        '#3b82f6',
                        '#1d4ed8',
                        '#ef4444',
                        '#dc2626',
                        '#10b981'
                    ],
                    borderWidth: 0,
                    hoverOffset: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            usePointStyle: true
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                const value = context.parsed;
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = ((value / total) * 100).toFixed(1);
                                return context.label + ': R$ ' + value.toLocaleString('pt-BR') + 
                                       ' (' + percentage + '%)';
                            }
                        }
                    }
                }
            }
        });
    }

    animateKPIProgressBars() {
        const progressBars = document.querySelectorAll('.progress-bar');
        progressBars.forEach((bar, index) => {
            setTimeout(() => {
                const width = bar.style.width;
                bar.style.width = '0%';
                setTimeout(() => {
                    bar.style.width = width;
                }, 100);
            }, index * 200);
        });
    }

    setupReportActions() {
        const reportButtons = document.querySelectorAll('.report-card .btn');
        reportButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const action = button.textContent.trim();
                this.showNotification(`Gerando ${action}...`, 'info');
                
                setTimeout(() => {
                    this.showNotification(`${action} gerado com sucesso!`, 'success');
                }, 2000);
            });
        });
    }

    setupAlertSettings() {
        const alertCheckboxes = document.querySelectorAll('.alert-setting input[type="checkbox"]');
        alertCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                const statusSpan = e.target.closest('.alert-setting').querySelector('.alert-status');
                if (e.target.checked) {
                    statusSpan.textContent = 'Ativo';
                    statusSpan.className = 'alert-status active';
                } else {
                    statusSpan.textContent = 'Inativo';
                    statusSpan.className = 'alert-status inactive';
                }
            });
        });

        const resolveButtons = document.querySelectorAll('.alert-history-item .btn-primary');
        resolveButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const alertItem = button.closest('.alert-history-item');
                alertItem.style.opacity = '0.5';
                button.textContent = 'Resolvido';
                button.disabled = true;
                this.showNotification('Alerta resolvido com sucesso!', 'success');
            });
        });
    }

    setupNotifications() {
        // Add CSS for notification toasts
        const style = document.createElement('style');
        style.textContent = `
            .notification-toast {
                position: fixed;
                top: 20px;
                right: 20px;
                background: var(--bg-card);
                border: 1px solid var(--border-color);
                border-radius: var(--border-radius);
                padding: var(--spacing-md);
                box-shadow: var(--shadow-lg);
                z-index: 3000;
                transform: translateX(100%);
                transition: transform var(--transition-normal);
            }
            
            .notification-toast.show {
                transform: translateX(0);
            }
            
            .notification-toast.success {
                border-left: 4px solid var(--success-color);
            }
            
            .notification-toast.error {
                border-left: 4px solid var(--error-color);
            }
            
            .notification-toast.warning {
                border-left: 4px solid var(--warning-color);
            }
            
            .notification-toast.info {
                border-left: 4px solid var(--primary-color);
            }
            
            .notification-content {
                display: flex;
                align-items: center;
                gap: var(--spacing-sm);
            }
            
            .notification-content i {
                font-size: var(--font-size-lg);
            }
            
            .notification-toast.success i {
                color: var(--success-color);
            }
            
            .notification-toast.error i {
                color: var(--error-color);
            }
            
            .notification-toast.warning i {
                color: var(--warning-color);
            }
            
            .notification-toast.info i {
                color: var(--primary-color);
            }
            
            .status-badge {
                padding: var(--spacing-xs) var(--spacing-sm);
                border-radius: var(--border-radius-sm);
                font-size: var(--font-size-xs);
                font-weight: 500;
            }
            
            .status-badge.success {
                background-color: #d1fae5;
                color: #065f46;
            }
            
            .status-badge.warning {
                background-color: #fef3c7;
                color: #92400e;
            }
            
            .status-badge.info {
                background-color: #dbeafe;
                color: #1e40af;
            }
            
            .trend-indicator {
                display: flex;
                align-items: center;
                gap: var(--spacing-xs);
                font-size: var(--font-size-sm);
                font-weight: 500;
            }
            
            .trend-indicator.positive {
                color: var(--success-color);
            }
            
            .trend-indicator.negative {
                color: var(--error-color);
            }
        `;
        document.head.appendChild(style);
    }

    setupAlerts() {
        // Simulate real-time alerts
        setInterval(() => {
            if (Math.random() < 0.1) { // 10% chance every interval
                const alertTypes = ['info', 'warning', 'error'];
                const messages = [
                    'Nova transação processada',
                    'Limite de despesas atingido',
                    'Margem de lucro abaixo do esperado',
                    'Backup automático realizado',
                    'Sistema atualizado com sucesso'
                ];
                
                const type = alertTypes[Math.floor(Math.random() * alertTypes.length)];
                const message = messages[Math.floor(Math.random() * messages.length)];
                
                this.showNotification(message, type);
            }
        }, 30000); // Check every 30 seconds
    }

    updateTime() {
        const now = new Date();
        const timeElements = document.querySelectorAll('.current-time');
        timeElements.forEach(element => {
            element.textContent = now.toLocaleTimeString('pt-BR');
        });
    }
}

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.dashboard = new Dashboard();
});

// Add some utility functions
const utils = {
    formatCurrency: (value) => {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(value);
    },
    
    formatPercentage: (value) => {
        return new Intl.NumberFormat('pt-BR', {
            style: 'percent',
            minimumFractionDigits: 1,
            maximumFractionDigits: 1
        }).format(value / 100);
    },
    
    formatDate: (date) => {
        return new Intl.DateTimeFormat('pt-BR').format(date);
    },
    
    debounce: (func, wait) => {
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
};

// Export for global use
window.utils = utils;
