import { useState } from 'react';
import { Provider } from 'react-redux';
import { useForm } from 'react-hook-form';
import { store } from './store';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';

// Form component using React Hook Form
function ContactForm() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  
  const onSubmit = (data: any) => {
    console.log('Form data:', data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700">Name</label>
        <input
          {...register('name', { required: 'Name is required' })}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
        />
        {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Email</label>
        <input
          type="email"
          {...register('email', { required: 'Email is required' })}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
        />
        {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
      </div>
      <button
        type="submit"
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
      >
        Submit
      </button>
    </form>
  );
}

function AppContent() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen bg-gray-100 py-6 flex flex-col justify-center sm:py-12">
      <div className="relative py-3 sm:max-w-xl sm:mx-auto">
        <div className="relative px-4 py-10 bg-white shadow-lg sm:rounded-3xl sm:p-20">
          <div className="max-w-md mx-auto">
            <div className="divide-y divide-gray-200">
              <div className="py-8 text-base leading-6 space-y-4 text-gray-700 sm:text-lg sm:leading-7">
                <div className="flex justify-center space-x-4 mb-8">
                  <a href="https://vite.dev" target="_blank" rel="noopener noreferrer">
                    <img src={viteLogo} className="h-24 w-24" alt="Vite logo" />
                  </a>
                  <a href="https://react.dev" target="_blank" rel="noopener noreferrer">
                    <img src={reactLogo} className="h-24 w-24 animate-spin" alt="React logo" />
                  </a>
                </div>
                
                <h1 className="text-3xl font-bold text-center mb-8 text-gray-900">
                  React + TypeScript + Vite + Tailwind
                </h1>
                
                <div className="text-center mb-8">
                  <button
                    onClick={() => setCount((count) => count + 1)}
                    className="bg-indigo-500 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded"
                  >
                    Count is {count}
                  </button>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h2 className="text-xl font-semibold mb-4">Installed Features:</h2>
                  <ul className="space-y-2 text-sm">
                    <li>✅ React 19+ with TypeScript</li>
                    <li>✅ Vite build tool</li>
                    <li>✅ Tailwind CSS</li>
                    <li>✅ ESLint + Prettier</li>
                    <li>✅ React Hook Form</li>
                    <li>✅ Redux Toolkit</li>
                    <li>✅ Storybook</li>
                  </ul>
                </div>

                <div className="mt-8">
                  <h2 className="text-xl font-semibold mb-4">Contact Form (React Hook Form):</h2>
                  <ContactForm />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

export default App;
