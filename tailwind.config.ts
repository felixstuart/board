import type { Config } from "tailwindcss";

function generateColorClasses(prefix: string, colors: string[]): string[] {
  const shades = [
    "50",
    "100",
    "200",
    "300",
    "400",
    "500",
    "600",
    "700",
    "800",
    "900",
  ];
  return colors.flatMap((color) =>
    shades.map((shade) => `${prefix}-${color}-${shade}`)
  );
}

// Define your color names here
const colorNames = [
  "gray",
  "red",
  "yellow",
  "green",
  "blue",
  "indigo",
  "purple",
  "pink",
];

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  safelist: [
    ...generateColorClasses("text", colorNames),
    ...generateColorClasses("bg", colorNames),
    {
      pattern: /bg-(red|indigo|blue)-(100|200|300|400|500|600|700|800|900)/,
    },
  ],
  plugins: [],
};
export default config;
