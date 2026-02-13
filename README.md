# DECOR - Website de Decoração

Um site moderno, rápido e otimizado para e-commerce de decoração, construído com React, TypeScript e Vite.

## 🚀 Recursos

- ⚡ **Performance otimizada** com Vite para builds ultra-rápidos
- 🎨 **Tailwind CSS** para estilização eficiente
- 📱 **Design responsivo** para todos os dispositivos
- 🖼️ **Lazy loading de imagens** para melhor performance
- 🎯 **Componentes reutilizáveis** bem estruturados
- 🔍 **SEO-friendly** com estrutura semântica
- ♿ **Acessibilidade** melhorada com ARIA labels

## 📋 Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
├── pages/              # Páginas da aplicação
├── types/              # Tipos TypeScript
├── hooks/              # Custom React hooks
├── utils/              # Funções utilitárias
├── styles/             # Estilos globais
├── App.tsx             # Componente principal
└── main.tsx            # Entry point
```

## 🛠️ Tecnologias Usadas

- React 18, TypeScript, Vite, Tailwind CSS, PostCSS

## 🚀 Desenvolvimento

```bash
# Iniciar servidor de desenvolvimento
npm run dev

# Acessar em: http://localhost:5173
```

## 🔨 Build para Produção

```bash
npm run build
npm run preview
```

---

**Desenvolvido com ❤️ para performance e qualidade**

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
