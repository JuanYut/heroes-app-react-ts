# Heroes App

Aplicación de héroes hecha con React y TypeScript. Es un proyecto de práctica que desarrollo siguiendo un curso.

## Tecnologías

- [React 19](https://react.dev): interfaz de usuario
- [TypeScript 6](https://www.typescriptlang.org): tipado estático
- [Vite 8](https://vite.dev): servidor de desarrollo y build
- [Tailwind CSS 4](https://tailwindcss.com): estilos
- [shadcn/ui](https://ui.shadcn.com): componentes, basados en [Radix UI](https://www.radix-ui.com)
- [Lucide](https://lucide.dev): iconos
- [ESLint 10](https://eslint.org): análisis de código

## Cómo ejecutarlo

Desarrollado con Node.js 24.

```bash
npm install
npm run dev
```

La aplicación queda disponible en `http://localhost:5173`.

## Scripts

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Revisa los tipos y genera la versión de producción en `dist/` |
| `npm run preview` | Sirve localmente la versión de producción |
| `npm run lint` | Revisa el código con ESLint |

## Estructura

```text
src/
├── components/ui/   # Componentes de shadcn/ui
├── lib/             # Utilidades
├── index.css        # Tailwind y variables del tema
└── main.tsx         # Punto de entrada
```

El alias `@/` apunta a `src/`, por ejemplo: `@/components/ui/button`.
