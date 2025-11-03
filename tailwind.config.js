/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      fontFamily: {
        sans: ["JosefinSans_400Regular", "JosefinSans_700Bold"]
      },
      colors: {
        dim: "#9495A5",
        dimmer: "#494C6B",
        "dim-dark": "#767992",
        "dimmer-dark": "#5B5E7E",
        "bg-light": "#FAFAFA",
        "bg-dark": "#171823",
        "raised-light": "#FFFFFF",
        "raised-dark": "#25273D",
        "checkbox-light": "#E3E4F1",
        "checkbox-dark": "#393A4B",
        "input-new-light": "#393A4B",
        "input-new-dark": "#C8CBE7",
        "input-done-light": "#D1D2DA",
        "input-done-dark": "#C8CBE7",
        "filter-blue": "#3A7CFD"
      }
    }
  },
  plugins: []
};
