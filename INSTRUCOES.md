# 🚀 Instruções de Execução - Dashboard Financeiro

## 📋 Pré-requisitos

Antes de executar o projeto, certifique-se de ter instalado:

- **Navegador Web Moderno**: Chrome, Firefox, Safari ou Edge (versão mais recente)
- **Node.js** (opcional, mas recomendado): Versão 14 ou superior
- **npm** (opcional): Para instalar dependências

## 🎯 Métodos de Execução

### Método 1: Servidor Local (Recomendado) ⭐

Este método é recomendado pois evita problemas de CORS e permite funcionalidades completas.

#### Passo 1: Instalar o Live-Server
```bash
# Instalar globalmente via npm
npm install -g live-server

# OU usar npx (sem instalação global)
npx live-server
```

#### Passo 2: Executar o Projeto
```bash
# Navegar para o diretório do projeto
cd dashteste

# Executar com live-server
live-server

# OU especificar porta personalizada
live-server --port=3000
```

#### Passo 3: Acessar o Dashboard
- O navegador abrirá automaticamente em `http://localhost:3000`
- Ou acesse manualmente: `http://localhost:3000/index.html`

### Método 2: Python (Alternativa)

Se você tem Python instalado:

```bash
# Python 3
python -m http.server 3000

# Python 2
python -m SimpleHTTPServer 3000
```

Acesse: `http://localhost:3000`

### Método 3: Node.js HTTP-Server

```bash
# Instalar http-server
npm install -g http-server

# Executar
http-server -p 3000 -o
```

### Método 4: Abertura Direta (Limitado)

⚠️ **Atenção**: Este método pode ter limitações devido a políticas de CORS.

- Abra o arquivo `index.html` diretamente no navegador
- Algumas funcionalidades podem não funcionar corretamente

## 🔧 Configurações Avançadas

### Personalizar Porta
```bash
# Live-server com porta personalizada
live-server --port=8080

# HTTP-server com porta personalizada
http-server -p 8080
```

### Configurações do Live-Server
O projeto inclui um arquivo `live-server.json` com configurações otimizadas:

```json
{
  "port": 3000,
  "host": "localhost",
  "root": ".",
  "open": "/index.html",
  "cors": true,
  "ignore": ["node_modules/**", ".git/**"]
}
```

### Scripts NPM
Se preferir usar npm scripts:

```bash
# Instalar dependências
npm install

# Executar em desenvolvimento
npm run dev

# Executar em produção
npm start
```

## 🌐 Acesso Remoto

Para acessar o dashboard de outros dispositivos na mesma rede:

```bash
# Live-server com acesso externo
live-server --host=0.0.0.0 --port=3000

# HTTP-server com acesso externo
http-server -a 0.0.0.0 -p 3000
```

Depois acesse: `http://[SEU-IP]:3000`

## 🐛 Solução de Problemas

### Problema: CORS Error
**Solução**: Use um servidor local (Método 1)

### Problema: Gráficos não carregam
**Solução**: Verifique a conexão com internet (Chart.js é carregado via CDN)

### Problema: Fonts não carregam
**Solução**: Verifique a conexão com internet (Google Fonts é carregado via CDN)

### Problema: Porta já em uso
**Solução**: Use uma porta diferente
```bash
live-server --port=3001
```

### Problema: Node.js não encontrado
**Solução**: 
1. Instale Node.js: https://nodejs.org/
2. Ou use o Método 2 (Python)
3. Ou use o Método 4 (abertura direta)

## 📱 Testando Responsividade

Para testar o dashboard em diferentes dispositivos:

1. **Chrome DevTools**: F12 → Toggle Device Toolbar
2. **Firefox DevTools**: F12 → Responsive Design Mode
3. **Dispositivos Reais**: Acesse via IP da rede local

## 🔍 Verificação de Funcionalidades

Após executar, verifique se todas as funcionalidades estão funcionando:

### ✅ Checklist de Funcionalidades
- [ ] Dashboard carrega corretamente
- [ ] Gráficos são exibidos
- [ ] KPIs mostram valores
- [ ] Menu lateral funciona
- [ ] Filtros de data funcionam
- [ ] Botão de atualizar funciona
- [ ] Modal de exportação abre
- [ ] Notificações aparecem
- [ ] Design é responsivo
- [ ] Animações funcionam

### 🎯 Funcionalidades Principais
1. **Visualização de Dados**: Gráficos interativos
2. **KPIs**: Métricas financeiras em tempo real
3. **Filtros**: Períodos personalizáveis
4. **Exportação**: Dados em múltiplos formatos
5. **Alertas**: Notificações automáticas
6. **Responsividade**: Adaptação a diferentes telas

## 🚀 Otimizações de Performance

### Para Desenvolvimento
```bash
# Live-server com hot-reload
live-server --watch=.

# Com logs detalhados
live-server --log-level=2
```

### Para Produção
```bash
# Minificar arquivos (opcional)
npm run build

# Servir arquivos estáticos
http-server -c-1 -p 3000
```

## 📊 Dados de Demonstração

O dashboard inclui dados simulados para demonstração:

- **Receita Total**: R$ 2.847.392
- **Despesas Totais**: R$ 1.923.847
- **Lucro Líquido**: R$ 923.545
- **Margem Líquida**: 32.4%

### Atualização de Dados
Os dados são atualizados automaticamente a cada 30 segundos ou manualmente via botão "Atualizar".

## 🎨 Personalização

### Modificar Cores
Edite as variáveis CSS em `styles.css`:
```css
:root {
    --primary-color: #2563eb; /* Cor principal */
    --success-color: #10b981; /* Cor de sucesso */
    /* ... outras variáveis */
}
```

### Modificar Dados
Edite o método `generateMockData()` em `script.js` para dados personalizados.

## 📞 Suporte

Se encontrar problemas:

1. **Verifique os logs do console** (F12 → Console)
2. **Confirme que está usando um servidor local**
3. **Teste em diferentes navegadores**
4. **Verifique a conexão com internet**

## 🎉 Pronto!

Após seguir estas instruções, você terá o dashboard financeiro rodando localmente com todas as funcionalidades ativas!

**URL de Acesso**: `http://localhost:3000`

---

**Desenvolvido com ❤️ para gestores financeiros**
