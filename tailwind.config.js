/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        home: {
          primary: "#1554B8",
          navy: "#0D2452",
          lightBlue: "#DCEAFF",
          background: "#F3F7FF",
          secondary: "#8B9BB8",
          rating: "#FFB21A",
          cyan: "#20C5CE",
          border: "#E5ECF6",
        },
      },
    },
  },
  plugins: [],
};
