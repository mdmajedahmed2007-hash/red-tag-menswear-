import type { Config } from "tailwindcss";
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { ink:"#111113", coal:"#1b1b1f", smoke:"#26262c", paper:"#f6f3ec", cream:"#efe8da", line:"#ddd5c6", red:{DEFAULT:"#e10600",deep:"#b00500",bright:"#ff2b1f"}, mute:"#6f6a5e" },
    fontFamily: { display:["var(--font-display)","Impact","sans-serif"], sans:["var(--font-sans)","system-ui","sans-serif"] },
    letterSpacing: { mega:"0.32em" },
  }},
  plugins: [],
} satisfies Config;
