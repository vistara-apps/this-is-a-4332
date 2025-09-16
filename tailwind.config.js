/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: 'hsl(240 10% 8%)',
        foreground: 'hsl(240 10% 98%)',
        card: 'hsl(240 10% 12%)',
        'card-foreground': 'hsl(240 10% 98%)',
        popover: 'hsl(240 10% 12%)',
        'popover-foreground': 'hsl(240 10% 98%)',
        primary: 'hsl(30 90% 55%)',
        'primary-foreground': 'hsl(240 10% 10%)',
        secondary: 'hsl(240 80% 30%)',
        'secondary-foreground': 'hsl(240 10% 98%)',
        muted: 'hsl(240 10% 15%)',
        'muted-foreground': 'hsl(240 5% 65%)',
        accent: 'hsl(30 90% 55%)',
        'accent-foreground': 'hsl(240 10% 10%)',
        destructive: 'hsl(0 84% 60%)',
        'destructive-foreground': 'hsl(240 10% 98%)',
        border: 'hsl(240 10% 20%)',
        input: 'hsl(240 10% 15%)',
        ring: 'hsl(30 90% 55%)',
      },
      borderRadius: {
        lg: '12px',
        md: '8px',
        sm: '4px',
        xl: '16px',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 8px hsla(0, 0%, 0%, 0.3)',
        modal: '0 10px 30px hsla(0, 0%, 0%, 0.5)',
      },
      spacing: {
        xs: '4px',
        sm: '8px',
        md: '16px',
        lg: '24px',
        xl: '32px',
      },
    },
  },
  plugins: [],
}