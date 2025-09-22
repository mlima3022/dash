# 📊 Dashboard Financeiro - FinControl

Um dashboard moderno e interativo para gestores da área financeira e controladoria, desenvolvido com tecnologias web modernas.

## 🚀 Funcionalidades

### 📈 Visualizações Principais
- **KPIs Financeiros**: Receita, despesas, lucro líquido e margem
- **Gráficos Interativos**: Receita vs despesas, fluxo de caixa, distribuição de despesas
- **Tendências**: Análise temporal da margem de lucro
- **Tabelas Dinâmicas**: Maiores despesas e transações recentes

### 🎛️ Controles e Filtros
- **Filtros de Período**: Hoje, 7 dias, 30 dias, trimestre, ano
- **Tipos de Gráfico**: Linha, barras e área
- **Navegação Intuitiva**: Menu lateral responsivo
- **Atualização em Tempo Real**: Botão de refresh com animação

### 📊 Relatórios e Exportação
- **Exportação Multi-formato**: Excel, PDF, CSV
- **Filtros de Período**: Para relatórios personalizados
- **Dados Estruturados**: Organizados por categoria e período

### 🔔 Sistema de Alertas
- **Notificações em Tempo Real**: Para eventos importantes
- **Alertas Personalizados**: Margem baixa, despesas excedidas
- **Painel de Notificações**: Histórico completo

### 📱 Design Responsivo
- **Mobile First**: Otimizado para dispositivos móveis
- **Interface Moderna**: Design clean e profissional
- **Acessibilidade**: Cores contrastantes e navegação por teclado

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica moderna
- **CSS3**: Variáveis CSS, Grid, Flexbox, animações
- **JavaScript ES6+**: Classes, módulos, async/await
- **Chart.js**: Biblioteca de gráficos interativos
- **Font Awesome**: Ícones vetoriais
- **Google Fonts**: Tipografia Inter

## 📁 Estrutura do Projeto

```
dashteste/
├── index.html          # Página principal
├── styles.css          # Estilos CSS
├── script.js           # Funcionalidades JavaScript
├── README.md           # Documentação
├── package.json        # Configuração do projeto
└── live-server.json    # Configuração do servidor
```

## 🚀 Como Executar

### Pré-requisitos
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Node.js (opcional, para servidor local)

### Instalação e Execução

1. **Clone ou baixe o projeto**
   ```bash
   git clone <url-do-repositorio>
   cd dashteste
   ```

2. **Execute com servidor local** (recomendado)
   ```bash
   # Instalar live-server globalmente
   npm install -g live-server
   
   # Executar o projeto
   live-server
   ```

3. **Ou execute diretamente**
   - Abra o arquivo `index.html` em um navegador
   - ⚠️ **Nota**: Algumas funcionalidades podem não funcionar devido a restrições CORS

## 🎨 Personalização

### Cores e Temas
As cores são definidas usando variáveis CSS no arquivo `styles.css`:

```css
:root {
    --primary-color: #2563eb;
    --success-color: #10b981;
    --error-color: #ef4444;
    --warning-color: #f59e0b;
    /* ... outras variáveis */
}
```

### Dados
Os dados são gerados dinamicamente no arquivo `script.js`. Para integrar com dados reais:

1. Modifique o método `generateMockData()` na classe `Dashboard`
2. Substitua por chamadas de API ou integração com banco de dados
3. Atualize os métodos de atualização de dados

### Gráficos
Os gráficos são criados usando Chart.js. Para personalizar:

1. Modifique os métodos `init*Chart()` na classe `Dashboard`
2. Ajuste cores, tipos e opções dos gráficos
3. Adicione novos tipos de visualização

## 📊 Dados de Exemplo

O dashboard inclui dados simulados para demonstração:

- **Receita**: R$ 2.847.392 (+12.5%)
- **Despesas**: R$ 1.923.847 (+8.2%)
- **Lucro Líquido**: R$ 923.545 (+18.7%)
- **Margem Líquida**: 32.4% (+2.1%)

### Categorias de Despesas
- Salários: 44.2%
- Marketing: 16.6%
- Tecnologia: 14.6%
- Operacional: 13.0%
- Administrativo: 7.8%
- Outros: 3.8%

## ⌨️ Atalhos de Teclado

- `Ctrl + R`: Atualizar dados
- `Ctrl + E`: Abrir modal de exportação
- `Escape`: Fechar modais

## 🔧 Configurações Avançadas

### Integração com APIs
Para conectar com dados reais, modifique o método `generateMockData()`:

```javascript
async generateMockData() {
    try {
        const response = await fetch('/api/financial-data');
        return await response.json();
    } catch (error) {
        console.error('Erro ao carregar dados:', error);
        return this.getDefaultData();
    }
}
```

### Configuração de Alertas
Personalize os alertas modificando o método `generateAlerts()`:

```javascript
generateAlerts() {
    return [
        {
            type: 'warning',
            title: 'Seu Alerta',
            message: 'Descrição do alerta',
            threshold: 100000, // Valor limite
            condition: 'greater_than' // Condição
        }
    ];
}
```

## 📱 Responsividade

O dashboard é totalmente responsivo e se adapta a diferentes tamanhos de tela:

- **Desktop**: Layout completo com sidebar
- **Tablet**: Sidebar colapsível
- **Mobile**: Layout otimizado para toque

## 🎯 Melhorias Futuras

### Funcionalidades Planejadas
- [ ] Integração com sistemas ERP
- [ ] Autenticação e controle de acesso
- [ ] Relatórios personalizados
- [ ] Dashboard em tempo real
- [ ] Exportação para Excel avançada
- [ ] Temas claro/escuro
- [ ] Múltiplos idiomas

### Otimizações Técnicas
- [ ] Lazy loading de componentes
- [ ] Cache de dados
- [ ] Compressão de assets
- [ ] Service Workers para offline
- [ ] Testes automatizados

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 📞 Suporte

Para suporte ou dúvidas:
- Abra uma issue no repositório
- Entre em contato via email
- Consulte a documentação técnica

## 🙏 Agradecimentos

- Chart.js pela biblioteca de gráficos
- Font Awesome pelos ícones
- Google Fonts pela tipografia Inter
- Comunidade open source pelas inspirações

---

**Desenvolvido com ❤️ para gestores financeiros**
