/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html"],
  theme: {
    extend: {
      transitionDuration: {
        mainTransition: "0.3s",
      },
      colors: {
        mainColor: "#19c8fa",
        secondaryColor: "#777",
        b333Color: "#333",
        transparentColor: "rgb(15 116 143 / 70%)",
      },
      spacing: {
        sectionPadding: "100px",
      },
    },
  },
  plugins: [],
};
