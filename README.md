# Roxinho — Açaí Frozen

Site Angular (standalone components, Angular 17) inspirado no layout de
hero/produto enviado, adaptado para uma loja de açaí frozen com carrinho
funcional.

## Rodar no StackBlitz

1. Acesse https://stackblitz.com/edit/angular-ivy (cria um projeto Angular em branco)
2. Apague os arquivos padrão da pasta `src/app`
3. Copie todos os arquivos deste projeto mantendo a mesma estrutura de pastas
4. O StackBlitz reinicia o servidor sozinho e mostra o preview ao vivo

## Rodar localmente

```bash
npm install
npm start
```

Abre em `http://localhost:4200`.

## Estrutura

- `app/components/nav` — barra de navegação fixa com contador do carrinho
- `app/components/hero` — seção principal com o copo de açaí, curtidas e botão "Pedir agora"
- `app/components/products` — grid com os 4 tamanhos (1L, 700ml, 500ml, 300ml)
- `app/components/cart` — carrinho lateral (drawer) com checkout simulado
- `app/services/cart.service.ts` — estado do carrinho via Angular signals
- `app/models/products.data.ts` — dados e preços dos produtos (edite aqui para mudar preços/descrições)
