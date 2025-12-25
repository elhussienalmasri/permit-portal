import type { Config } from "tailwindcss";
// @ts-ignore
import daisyui from "daisyui";

const config: Config = {
  content: ["./app/**/*.{vue,ts,js}"],
  theme: { extend: {} },
  plugins: [daisyui],
};

export default config;



