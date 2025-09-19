/** @type {import('tailwindcss').Config} */
import plugin from "tailwindcss/plugin";
// import preset from "./tailwind-preset.js"

export default {
  // presets: [preset],
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"], // Include only relevant files
  darkMode: 'class',
  mode: 'jit', // Not required in Tailwind 3.x+
  theme: {
    screens: {
      'smx':'350',
      'mmx': '375px',  // Mobile devices like 375px width
      'sm': '575px',   // Tailwind's default for small devices (phone)
      'md': '767px',   // Medium devices (tablets)
      'lg': '1024px',  // Large devices (desktops)
      'xl': '1280px',  // Extra large devices (larger screens)
    },
    extend: {
      container: {
        screens: {
          default: "100%",
          sm: "100%",
          md: "100%",
          lg: "100%",
          xl: "100%",
          "2xl": "100%",
        },
      },
      spacing: {
        1: "1rem",
        84: "21rem",
        96: "24rem",
        40:"4rem"
      },
      animation: {
        wiggle: "wiggle 1s ease-in-out infinite",
      },
      keyframes: {
        wiggle: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
      },

      borderRadius: {
        sm: "4px",
        md: "8px",
        lg: "12px",
        xl: "16px",
        "2xl": "24px",
        "3xl": "32px",
        "4xl": "40px", // Custom large rounded value
        "5xl": "50px",
        full: "9999px", // Completely rounded (for circles)
      },
    },
    colors: {
      "gray": "#999999",
      "gray-200": "#C2C2C2",
      "gray-300": "#666666",
      "gray-400": "#BFBFBF",
      "dark-gray": "#706A6A",
      "dark-gray-500": "#585858",
      black: "#000000",
      "black-200": "#EDEDED",
      "black-400": "#7F7F7F",
      "black-500": "#1A1A1A",
      "black-600": "#4F4F4F",
      "black-800": "#282627",
      "black-900": "#111111",
      "blue-600": "#1C74D0",
      red: "#E91B1A",
      "red-500": "#BB0100",
      white: "#fff",
      "white-700": "#8A8FB9",
    },
    fontSize: {
      xsm: "1rem",
      sm: "1.2rem",
      base: "1.4rem",
      xl: "1.6rem",
      "2xl": "1.8rem",
      "3xl": "2rem",
      "4xl": "2.2rem",
      "5xl": "2.4rem",
    },
  },
  plugins: [
    plugin(function ({ addComponents, theme }) {
      const buttons = {
        // it is default btns using in the whole project
        ".btn": {
          "@apply p-4 rounded-sm font-bold w-full": {},
          fontSize: theme("fontSize.base"),
        },
        ".btn-primary": {
          "@apply bg-red-500 text-white border border-red-500 \
                hover:bg-white hover:text-red-500 \
           transition-all duration-300 ease-in-out": {}, // Pure utility classes
        },
        ".btn-red": {
          backgroundColor: theme("colors.red-500"),
          color: theme("colors.white"),
          border: `1px solid ${theme("colors.red-500")}`, // Add a default border
          "&:hover": {
            backgroundColor: theme("colors.white"),
            color: theme("colors.red-500"),
            border: `1px solid ${theme("colors.red-500")}`,
          },
        },
      };

      addComponents(buttons);
    }),
    plugin(function ({ addUtilities }) {
      const newUtilities = {
        ".text-shadow": {
          textShadow: "2px 2px 4px rgba(0, 0, 0, 0.2)",
        },
        ".text-shadow-md": {
          textShadow: "3px 3px 6px rgba(0, 0, 0, 0.3)",
        },
        ".text-shadow-lg": {
          textShadow: "4px 4px 8px rgba(0, 0, 0, 0.4)",
        },
      };

      addUtilities(newUtilities, ["responsive", "hover"]);
    }),
  ],
};
