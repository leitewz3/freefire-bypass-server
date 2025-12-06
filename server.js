const express = require('express');
const app = express();

// Configurar para usar UTF-8
app.use(express.json());
app.use((req, res, next) => {
    res.header('Content-Type', 'application/json; charset=utf-8');
    next();
});

// ========== ROTA 1: Página inicial ==========
app.get('/', (req, res) => {
    res.header('Content-Type', 'text/html; charset=utf-8');
    res.send('<h1 style="color: green;">? Servidor Free Fire Online!</h1>');
});

// ========== ROTA 2: Health Check ==========
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        status: 'online',
        message: 'Servidor funcionando perfeitamente!',
        timestamp: new Date().toISOString()
    });
});

// ========== ROTA 3: Validar Licença ==========
app.post('/api/validate', (req, res) => {
    console.log('?? Validação recebida:', req.body);
    
    const { license_key, hwid } = req.body;
    
    // Validação simples
    if (!license_key) {
        return res.json({
            success: false,
            valid: false,
            message: '? license_key é obrigatório'
        });
    }
    
    // Simulação de banco de dados
    const licenses = {
        'TEST-001': { plan: 'vip', expires: '2024-12-31', devices: [] },
        'VIP-USER': { plan: 'premium', expires: '2024-12-31', devices: [] },
        'FREE-TEST': { plan: 'free', expires: '2024-06-30', devices: [] }
    };
    
    const license = licenses[license_key];
    
    if (!license) {
        return res.json({
            success: false,
            valid: false,
            message: '? Licença não encontrada'
        });
    }
    
    // Resposta de SUCESSO
    res.json({
        success: true,
        valid: true,
        message: '? Licença válida!',
        data: {
            license_key: license_key,
            hwid: hwid || 'Não informado',
            plan: license.plan,
            expires_at: license.expires,
            status: 'active',
            days_remaining: 30
        }
    });
});

// ========== ROTA 4: Obter Proxy ==========
app.get('/api/proxy', (req, res) => {
    const proxies = [
        "72.61.120.201:25599",
        "45.77.89.123:3128",
        "198.54.117.10:8080"
    ];
    
    const randomProxy = proxies[Math.floor(Math.random() * proxies.length)];
    
    res.json({
        success: true,
        proxy: randomProxy,
        country: "US",
        premium: true,
        timestamp: new Date().toISOString()
    });
});

// ========== INICIAR SERVIDOR ==========
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`? Servidor Free Fire rodando na porta ${PORT}`);
    console.log(`?? Acesse: http://localhost:${PORT}`);
    console.log(`?? Health: http://localhost:${PORT}/api/health`);
    console.log(`?? Validate: POST http://localhost:${PORT}/api/validate`);
});