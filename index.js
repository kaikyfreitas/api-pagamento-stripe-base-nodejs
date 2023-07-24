require('dotenv').config();
const express = require('express');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware para servir arquivos estáticos da pasta 'public'
app.use(express.static('public'));

// Rota principal (não estritamente necessário, mas bom para testes)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Rota para criar a sessão de checkout
app.post('/create-checkout-session', async (req, res) => {
    try {
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: [
                {
                    // Exemplo de item. Em uma aplicação real, isso viria do seu banco de dados.
                    price_data: {
                        currency: 'brl', // Moeda brasileira
                        product_data: {
                            name: 'Produto Exemplo',
                            images: ['https://i.imgur.com/EHyR2nP.png'], // Imagem opcional
                        },
                        unit_amount: 1000, // Preço em centavos (R$ 10,00)
                    },
                    quantity: 1,
                },
            ],
            mode: 'payment',
            // URLs para onde o usuário será redirecionado
            success_url: `http://localhost:${PORT}/success.html`,
            cancel_url: `http://localhost:${PORT}/cancel.html`,
        });

        res.json({ id: session.id });
    } catch (error) {
        console.error("Erro ao criar sessão de checkout:", error);
        res.status(500).send("Erro interno do servidor");
    }
});


app.listen(PORT, () => {
    console.log(`✅ Servidor rodando em http://localhost:${PORT}`);
});