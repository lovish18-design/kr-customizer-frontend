/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
    "./src/lib/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#171717",
        muted: "#6f6f67",
        cream: "#fffdf7",
        butter: "#ffd70a",
        olive: "#74660d",
        mist: "#f6f6f2",
        line: "#e8e6da"
      },
      boxShadow: {
        soft: "0 22px 70px rgba(23, 23, 23, 0.08)",
        card: "0 14px 34px rgba(28, 28, 20, 0.08)"
      },
      animation: {
        floaty: "floaty 6s ease-in-out infinite",
        reveal: "reveal 0.7s ease both"
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" }
        },
        reveal: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        }
      }
    }
  },
  plugins: []
};
