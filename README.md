This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# LinkVault

## Project Dependencies & Their Role in LinkVault

- **react-router-dom**: Routes between the main bookmarks vault view and authentication flows (login, registration, forgot password, OTP verification, and password reset).
- **axios**: Handles HTTP requests for bookmark CRUD operations, link metadata/preview fetching, and authentication/password-recovery endpoints.
- **zustand**: Manages client-wide UI and vault state, including light/dark theme switching, active smart views/collections, search/sort controls, and the Add Bookmark modal state.
- **formik**: Powers controlled forms and submission handling for adding/editing bookmarks, signing in, registering, and resetting passwords.
- **yup**: Validates bookmark URLs, required titles, email addresses, 6-digit OTP inputs, and password confirmation rules alongside Formik.
- **tailwindcss**: Provides utility styling driven by centralized LinkVault design tokens in `src/index.css` so light mode, dark mode, and auth screens stay consistent without hardcoded values.
- **react-icons**: Renders standard UI icons across the sidebar, search/sort toolbar, bookmark cards (favorite star, edit, delete, open), and auth inputs.
