# React TypeScript Development Environment

A complete React development environment with TypeScript, Vite, Tailwind CSS, Redux Toolkit, React Hook Form, Storybook, and more.

## 🚀 Installed Features

- ✅ **Node.js 18+ & npm** - JavaScript runtime and package manager
- ✅ **React 19+ with TypeScript** - Latest React with full TypeScript support
- ✅ **Vite** - Fast build tool and development server
- ✅ **Tailwind CSS** - Utility-first CSS framework
- ✅ **ESLint + Prettier** - Code quality and formatting
- ✅ **React Hook Form** - Performant forms with easy validation
- ✅ **Redux Toolkit (RTK)** - Modern Redux with simplified API
- ✅ **React Redux** - React bindings for Redux
- ✅ **Storybook** - Component development and testing
- ✅ **Vitest** - Unit testing framework
- ✅ **Playwright** - End-to-end testing

## 🛠️ Development Tools

### Browser Extensions (Install Manually)
- **React DevTools** - [Chrome](https://chrome.google.com/webstore/detail/react-developer-tools/fmkadmapgofadopljbjfkapdkoienihi) | [Firefox](https://addons.mozilla.org/en-US/firefox/addon/react-devtools/)
- **Redux DevTools** - [Chrome](https://chrome.google.com/webstore/detail/redux-devtools/lmhkpmbekcpmknklioeibfkpmmfibljd) | [Firefox](https://addons.mozilla.org/en-US/firefox/addon/reduxdevtools/)

## 📦 Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build

# Code Quality
npm run lint         # Run ESLint
npm run lint:fix     # Fix ESLint errors

# Storybook
npm run storybook    # Start Storybook development server
npm run build-storybook  # Build Storybook for production

# Testing
npm test             # Run tests with Vitest
```

## 🎨 Styling

This project uses **Tailwind CSS** for styling. The configuration is in `tailwind.config.js`.

### Example Usage:
```tsx
<div className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
  Button
</div>
```

## 🔄 State Management

Redux Toolkit is configured and ready to use. Check `src/store/` for:
- `index.ts` - Store configuration
- `hooks.ts` - Typed Redux hooks

### Example Usage:
```tsx
import { useAppDispatch, useAppSelector } from './store/hooks';

function MyComponent() {
  const dispatch = useAppDispatch();
  const data = useAppSelector(state => state.someData);
  // ...
}
```

## 📝 Forms

React Hook Form is integrated for performant forms with validation.

### Example Usage:
```tsx
import { useForm } from 'react-hook-form';

function MyForm() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  
  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('name', { required: 'Name is required' })} />
      {errors.name && <p>{errors.name.message}</p>}
      <button type="submit">Submit</button>
    </form>
  );
}
```

## 🎭 Storybook

Storybook is configured for component development and testing.

```bash
npm run storybook  # Start Storybook
```

## 🧪 Testing

- **Vitest** for unit testing
- **Playwright** for end-to-end testing
- **Storybook** for component testing

## 📁 Project Structure

```
src/
├── assets/          # Static assets
├── components/      # Reusable components
├── store/          # Redux store configuration
│   ├── index.ts    # Store setup
│   └── hooks.ts    # Typed Redux hooks
├── stories/        # Storybook stories
├── App.tsx         # Main App component
├── main.tsx        # Entry point
└── index.css       # Global styles with Tailwind
```

## 🚀 Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Open in browser:**
   - Development: http://localhost:5173
   - Storybook: http://localhost:6006

## 🔧 Configuration Files

- `vite.config.js` - Vite configuration
- `tailwind.config.js` - Tailwind CSS configuration
- `eslint.config.js` - ESLint configuration
- `.prettierrc` - Prettier configuration
- `tsconfig.json` - TypeScript configuration

## 📚 Additional Resources

- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [Vite Documentation](https://vitejs.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)
- [React Hook Form Documentation](https://react-hook-form.com/)
- [Storybook Documentation](https://storybook.js.org/)
