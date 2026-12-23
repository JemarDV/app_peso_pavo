module.exports = {
  content: ['./src.html'],
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] },
      colors: {
        navy: { 850: '#131C31', 900: '#0F172A', 950: '#090E1A' },
        sage: {
          50: '#F3F7F4', 100: '#E2ECE5', 200: '#C5D9CC', 300: '#9DC0AA',
          400: '#72A285', 500: '#528567', 600: '#3E6A50', 700: '#335542',
        },
      },
      boxShadow: {
        'soft-xl': '0 20px 40px -15px rgba(15, 23, 42, 0.12)',
        'sage-glow': '0 10px 25px -5px rgba(82, 133, 103, 0.35)',
      },
    },
  },
};
