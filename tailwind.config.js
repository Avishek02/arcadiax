export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        base: "#F7F9FC",
        ink: "#0F172A",
        surface: "rgba(255,255,255,0.7)",
        line: "rgba(15, 23, 42, 0.08)",
        accent: { blue: "#3B82F6", violet: "#8B5CF6", mint: "#10B981" }
      },
      boxShadow: {
        soft: "0 10px 30px rgba(15, 23, 42, 0.08)",
        glass: "0 6px 24px rgba(59, 130, 246, 0.15)"
      },
      borderRadius: { xl2: "1rem" },
      fontFamily: { inter: ["Inter", "system-ui", "sans-serif"] }
    }
  },
  plugins: []
}
