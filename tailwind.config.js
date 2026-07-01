export default {
  content: ["./index.html", "./app/**/*.{js,jsx}"],
  theme: {
    extend: {
      boxShadow: {
        glow: "0 30px 80px rgba(99, 102, 241, 0.18)",
      },
      colors: {
        surface: "#11141d",
        panel: "rgba(15, 23, 42, 0.72)",
      },
    },
  },
  plugins: [],
};
