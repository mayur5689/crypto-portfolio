/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
      },
      colors: {
        background: '#0C0F1A',
        card: '#13172A',
        primary: '#6A5CFF',
        secondary: '#3D7EFF',
        accent: '#8A7FFF',
        success: '#19E38A',
        textGray: '#A1A2B6',
        border: '#1E2237',
      },
      backgroundImage: {
        'hero-glow': 'radial-gradient(circle at 50% 0%, #6A5CFF20 0%, transparent 70%)',
        'card-gradient': 'linear-gradient(180deg, rgba(30, 34, 55, 0.5) 0%, rgba(19, 23, 42, 0.5) 100%)',
      }
    }
  },
  plugins: [],
}

