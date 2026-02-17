/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // POS အတွက် အသုံးများတဲ့ အရောင်တွေကို ဒီမှာ Custom သတ်မှတ်နိုင်ပါတယ်
        primary: "#3B82F6",    // Blue
        success: "#22C55E",    // Green
        danger: "#EF4444",     // Red
        warning: "#F59E0B",    // Orange
      }
    },
  },
  plugins: [],
}