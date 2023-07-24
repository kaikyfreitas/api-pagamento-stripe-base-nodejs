# API Base para Pagamentos com Stripe

![Node.js](https://img.shields.io/badge/Node.js-18.x-green?logo=nodedotjs)
![Express.js](https://img.shields.io/badge/Express.js-4.18-lightgrey?logo=express)
![Stripe](https://img.shields.io/badge/Stripe-API-6772E5?logo=stripe)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

Uma aplicação base completa que demonstra a integração de um fluxo de pagamento utilizando **Stripe Checkout**. O projeto consiste em um front-end simples (HTML estático) e um back-end (Node.js/Express) que se comunica com a API da Stripe para criar uma sessão de pagamento segura.

## ✨ Features

-   **Checkout Redirecionado:** Usa o Stripe Checkout, a página de pagamento otimizada e hospedada pela própria Stripe, garantindo segurança (PCI compliance) e uma ótima experiência de usuário.
-   **Front-end e Back-end:** Demonstra a comunicação cliente-servidor necessária para iniciar um pagamento.
-   **Gerenciamento de Chaves:** Utiliza um arquivo `.env` para armazenar a chave secreta da API da Stripe de forma segura.
-   **Páginas de Sucesso e Cancelamento:** Rotas de redirecionamento para feedback visual ao usuário após a tentativa de pagamento.

## 📦 Instalação e Configuração

1.  **Crie uma conta na Stripe:**
    -   Vá para [stripe.com](https://stripe.com) e crie uma conta.
    -   No painel, encontre suas chaves de API no **modo de teste**.

2.  **Clone o repositório e instale as dependências:**
    ```bash
    git clone <URL_DO_SEU_REPOSITORIO>
    cd api-pagamento-stripe-base-nodejs
    npm install
    ```

3.  **Configure suas chaves de API:**
    -   Crie um arquivo `.env` na raiz e adicione sua **Chave Secreta**:
      `STRIPE_SECRET_KEY=sk_test_xxxxxxxxxx`
    -   Abra o arquivo `public/index.html` e insira sua **Chave Publicável** na linha `const stripe = Stripe('pk_test_xxxxxxxxxx');`.

## ▶️ Como Executar

```bash
npm run dev