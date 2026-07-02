/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
    ],

    theme: {
        extend: {
            colors: {
                primary: "#03AED2",
                warning: "#F8DE22",
                accent: "#F45B26",
                danger: "#D12052",
            },
        },
    },

    plugins: [],
};