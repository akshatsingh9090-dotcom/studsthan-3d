
/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    '@tailwindcss/postcss': {}, // <--- This was the change needed
    autoprefixer: {},
  },
};

export default config;