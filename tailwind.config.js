/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  safelist: [
    'border-lime-700', 'text-lime-300', 'bg-lime-700', 'hover:bg-lime-600',
    'border-green-700', 'text-green-300', 'bg-green-700', 'hover:bg-green-600',
    'border-yellow-700', 'text-yellow-300', 'bg-yellow-700', 'hover:bg-yellow-600',
    'border-amber-700', 'text-amber-300', 'bg-amber-700', 'hover:bg-amber-600',
    'border-emerald-700', 'text-emerald-300', 'bg-emerald-700', 'hover:bg-emerald-600',
    'border-fuchsia-700', 'text-fuchsia-300', 'bg-fuchsia-700', 'hover:bg-fuchsia-600',
    'bg-gray-800', 'text-gray-300',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
