// Windows(webpack 모드)에서만 Tailwind를 PostCSS로 처리한다. Turbopack은 next.config.ts의 설정을 쓴다.
const config = {
  plugins: process.env.TAILWIND_POSTCSS === "1" ? { "@tailwindcss/postcss": {} } : {},
};

export default config;
