const express = require('express');
const cors = require('cors');
const app = express()
const path = require('path');;
const port = 3000;

app.use(express.json());
app.use(cors());

const users = [
    { id: 1, nome: 'Ana Silva', email: 'ana@email.com' },
    { id: 2, nome: 'Carlos Souza', email: 'carlos@email.com' },
    { id: 3, nome: 'Beatriz Oliveira', email: 'bea@email.com' }
];

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/users', (req, res) => {
    const { nome } = req.query;

    try {
        if (nome) {
            const filteredUsers = users.filter(u => 
                u.nome.toLowerCase().includes(nome.toLowerCase())
            );
            return res.status(200).json(filteredUsers);
        }

        return res.status(200).json(users);
    } catch (error) {
        return res.status(500).json({ error: "Erro interno no servidor." });
    }
});

app.get('/users/:id', (req, res) => {
    const id = parseInt(req.params.id);

   
    if (isNaN(id)) {
        return res.status(400).json({ error: "ID deve ser um número." });
    }

    const user = users.find(u => u.id === id);

    if (!user) {
        return res.status(404).json({ error: "Usuário não encontrado." });
    }

    return res.status(200).json(user);
});

app.post('/users', (req, res) => {
    const { nome, email } = req.body;

    if (!nome || !email) {
        return res.status(400).json({ 
            error: "Os campos 'nome' e 'email' são obrigatórios." 
        });
    }

    try {
        const newUser = {
            id: users.length + 1,
            nome,
            email
        };

        users.push(newUser);

     
        return res.status(201).json(newUser);
    } catch (error) {
        return res.status(500).json({ error: "Erro ao criar usuário." });
    }
});


app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});