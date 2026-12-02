module.exports = {
  darkMode: ['class'],
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}', './lib/**/*.{js,jsx}'],
  theme: { extend: { colors: {
    background:'hsl(var(--background))', foreground:'hsl(var(--foreground))',
    border:'hsl(var(--border))', input:'hsl(var(--input))', ring:'hsl(var(--ring))',
    card:{DEFAULT:'hsl(var(--card))',foreground:'hsl(var(--card-foreground))'},
    primary:{DEFAULT:'hsl(var(--primary))',foreground:'hsl(var(--primary-foreground))'},
    secondary:{DEFAULT:'hsl(var(--secondary))',foreground:'hsl(var(--secondary-foreground))'},
    muted:{DEFAULT:'hsl(var(--muted))',foreground:'hsl(var(--muted-foreground))'},
    accent:{DEFAULT:'hsl(var(--accent))',foreground:'hsl(var(--accent-foreground))'},
    sage:'#dbe3d3', forest:'#173c2b', cream:'#f8f5ed', gold:'#a38350'
  }, borderRadius:{lg:'var(--radius)',md:'calc(var(--radius) - 2px)',sm:'calc(var(--radius) - 4px)'}, fontFamily:{sans:['Arial','Helvetica','sans-serif'],display:['Georgia','Times New Roman','serif']}, boxShadow:{soft:'0 18px 60px -32px rgba(23,60,43,.35)'} } },
  plugins: [require('tailwindcss-animate')]
};
