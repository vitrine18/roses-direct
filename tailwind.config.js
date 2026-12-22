
/** @type {import('tailwindcss').Config} */

module.exports = {

  // ============================================================
  // ARCHIVOS HTML QUE TAILWIND DEBE EXAMINAR
  // ============================================================

  content: [
    "./*.html",
    "./**/*.html",
    "./src/**/*.{html,js}",
    "./components/**/*.{html,js}"
  ],

  // ============================================================
  // CONFIGURACIÓN DEL TEMA
  // ============================================================

  theme: {

    extend: {

      fontFamily: {
        heading: ["Outfit", "sans-serif"],
        sans: ["Inter", "sans-serif"],
      },

      colors: {
        textMain: "#0f172a",
        textMuted: "#475569",
        "soft-white": "#ffffffcc",
      },

    },

  },

  // ============================================================
  // PLUGINS
  // ============================================================

  plugins: [],

}
