const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();

app.use(express.json({ limit: '50mb' }));
app.use(express.static(path.join(__dirname, 'public')));

// Trava de segurança: se o express.static falhar, ele avisa o motivo
app.get('/', (req, res) => {
    const indexPath = path.join(__dirname, 'public', 'index.html');
    if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
    } else {
        res.send('<h1 style="color: red; font-family: sans-serif; text-align: center; margin-top: 50px;">Erro: O arquivo index.html não foi encontrado!</h1><p style="text-align: center; font-family: sans-serif;">Certifique-se de que o arquivo <b>index.html</b> foi criado e salvo <b>dentro da pasta "public"</b>.</p>');
    }
});

app.post('/api/gerar-base', (req, res) => {
    try {
        const filePath = path.join(__dirname, 'public', 'dados.json');
        fs.writeFileSync(filePath, JSON.stringify(req.body, null, 2));
        res.json({ message: 'Base de dados consolidada com sucesso!' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erro ao salvar o arquivo.' });
    }
});

// Mudamos a porta para 3030 para fugir de conflitos!
if (!process.env.VERCEL) {
    const PORT = 3030;
    app.listen(PORT, () => {
        console.log(`🚀 Aumed Table (Dev Mode) rodando em http://localhost:${PORT}`);
    });
}

module.exports = app;