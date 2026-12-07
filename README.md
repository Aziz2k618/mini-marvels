# React + Vite

## WooCommerce catalogue

The storefront reads published products from WooCommerce's public Store API when
`VITE_WOOCOMMERCE_URL` is set. Copy `.env.example` to `.env.local`, replace the
example with the WordPress/WooCommerce site address, then restart the Vite server.

Only the public Store API endpoint is used (`/wp-json/wc/store/v1/products`): do
not add WooCommerce REST API consumer keys or secrets to any Vite environment file.
If the site is on another domain, it must allow the storefront's deployed origin
through CORS. Until a URL is configured, the existing local catalogue remains as a
safe development fallback.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
