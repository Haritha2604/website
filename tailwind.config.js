const plugin = require('tailwindcss/plugin')

/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './app/**/*.{js,ts,jsx,tsx,mdx}',
        './pages/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
        './templates/**/*.{js,ts,jsx,tsx,mdx}',
        './lib/**/*.{js,ts,jsx,tsx,mdx}',
        './utils/**/*.{js,ts,jsx,tsx,mdx}',
        './hooks/**/*.{js,ts,jsx,tsx,mdx}',
        './PostBody.module.css', // Include custom styles
    ],
    safelist: [
        'checkmark', // Safelist your custom class to ensure Tailwind generates it
    ],
    theme: {
        splcontainer: {
            center: true,
            padding: {
                DEFAULT: '1rem',
                laptop: '1.5rem',
                desktop: '2rem',
            },
            screens: {
                mobile: '100%',
                tab: '100%',
                laptop: '600px',
                desktop: '790px',
                large: '925px',
                midLarge: '1055px',
                extraLarge: '1080px',
                wide: '1200px',
                ultra: '1360px',
                ultraPlus: '1400px',
                ultraMax: '1440px',
                wide2k: '1600px',
                ultraWide: '1920px',
                ultraWide: '1920px',
                wide4k: '2560px',
            },
        },
        extend: {
            width: {
                maxWidth: '1512px',
            },
            colors: {
                darkest_blue: '#17245F',
                dark_blue: '#004F9E',
                dark_blue_2: '#01417B',
                dark_blue_3: '#00284B',
                light_blue: '#18B2E8',
                light_blue_2: '#005BAA',
                additional_blue: '#B8EBFF',
                background_light_blue: '#F3FBFF',
                orange: '#E9580C',
                orange_200: '#D13F00',
                orange_300: '#B72C00',
                light_orange: '#FDD2B9',
                additional_light_orange: '#FDEEE7',
                sap_yellow: '#EEA900',
                sap_grey: '#52585C',
                white: '#FFFFFF',
                main_text: '#333333',
                grey_2: '#52595C',
            },
            spacing: {
                8: '2rem',
                16: '4rem',
                24: '6rem',
                28: '7rem',
                32: '8rem',
                40: '10rem',
                48: '12rem',
                56: '14rem',
                64: '16rem',
                72: '18rem',
                80: '20rem',
                88: '22rem',
                96: '24rem',
                104: '26rem',
                112: '28rem',
                120: '30rem',
            },
            letterSpacing: {
                tighter: '-.04em',
            },
            lineHeight: {
                tight: 1.2,
            },
            animation: {
                'infinite-scroll': 'infinite-scroll 35s linear infinite',
                'avatar-float': 'avatar-float 6s ease-in-out infinite',
                'avatar-float-alt': 'avatar-float-alt 6s ease-in-out infinite',
                'word-color': 'word-color 0.9s forwards',
            },
            keyframes: {
                'infinite-scroll': {
                    from: { transform: 'translateX(0)' },
                    to: { transform: 'translateX(-100%)' },
                },
                'avatar-float': {
                    '0%': { transform: 'translate(0, 0)' },
                    '25%': { transform: 'translate(5px, -4px)' },
                    '50%': { transform: 'translate(-5px, 5px)' },
                    '75%': { transform: 'translate(4px, 3px)' },
                    '100%': { transform: 'translate(0, 0)' },
                },
                'avatar-float-alt': {
                    '0%': { transform: 'translate(0, 0)' },
                    '25%': { transform: 'translate(-4px, 5px)' },
                    '50%': { transform: 'translate(5px, -3px)' },
                    '75%': { transform: 'translate(-3px, -4px)' },
                    '100%': { transform: 'translate(0, 0)' },
                },
                'word-color': {
                    '0%': { color: '#a4a4a4' },
                    '100%': { color: '#333333' },
                },
            },
        },
        screens: {
            mobile: '375px',
            tab: '480px',
            laptop: '769px',
            desktop: '1025px',
            large: '1200px',
            midLarge: '1300px',
            extraLarge: '1400px',
            wide: '1600px',
            ultra: '1680px',
            ultraPlus: '1400px',
            ultraMax: '1440px',
            wide2k: '1600px',
            ultraWide: '1920px',
            ultraWide: '1920px',
            wide4k: '2560px',
        },
    },
    plugins: [
        require('tailwindcss-debug-screens'),
        plugin(({ addComponents }) => {
            addComponents({
                '.mp-container': {
                    width: '100%',
                    marginLeft: 'auto',
                    marginRight: 'auto',
                    paddingLeft: '1rem',
                    paddingRight: '1rem',
                },
                '@screen midLarge': {
                    '.mp-container': {
                        maxWidth: '1200px',
                        paddingLeft: '0rem',
                        paddingRight: '0rem',
                    },
                },
                '@screen extraLarge': {
                    '.mp-container': {
                        maxWidth: '1296px',
                    },
                },
            })
        }),
        plugin(({ addUtilities }) => {
            const clamp = (min, vw, max) => `clamp(${min}px, ${vw}vw, ${max}px)`
            const typeStyle = (family, min, vw, max, lineHeight) => ({
                fontFamily: family,
                fontSize: clamp(min, vw, max),
                lineHeight,
            })
            addUtilities({
                '.mp-h1': typeStyle('proxima_nova_regular', 40, 6, 72, '1.14'),
                '.mp-h1-semi': typeStyle(
                    'proxima_nova_semiBold',
                    40,
                    6,
                    72,
                    '1.14',
                ),
                '.mp-h1-bold': typeStyle(
                    'proxima_nova_bold',
                    40,
                    6,
                    72,
                    '1.14',
                ),
                '.mp-h2': typeStyle(
                    'proxima_nova_semiBold',
                    36,
                    5,
                    64,
                    '1.156',
                ),
                '.mp-h3': typeStyle(
                    'proxima_nova_regular',
                    32,
                    4.5,
                    56,
                    '1.18',
                ),
                '.mp-h3-semi': typeStyle(
                    'proxima_nova_semiBold',
                    32,
                    4.5,
                    56,
                    '1.18',
                ),
                '.mp-h4': typeStyle('proxima_nova_semiBold', 28, 4, 48, '1.21'),
                '.mp-h5': typeStyle(
                    'proxima_nova_regular',
                    24,
                    3.4,
                    40,
                    '1.25',
                ),
                '.mp-h6': typeStyle(
                    'proxima_nova_regular',
                    20,
                    3,
                    32,
                    '1.3125',
                ),
                '.mp-h7': typeStyle(
                    'proxima_nova_regular',
                    18,
                    2.5,
                    24,
                    '1.4167',
                ),
                '.mp-p1': typeStyle('proxima_nova_regular', 18, 2, 20, '1.5'),
                '.mp-p1-semi': typeStyle(
                    'proxima_nova_semiBold',
                    18,
                    2,
                    20,
                    '1.5',
                ),
                '.mp-p2': typeStyle(
                    'proxima_nova_regular',
                    16,
                    1.8,
                    18,
                    '1.556',
                ),
                '.mp-p2-semi': typeStyle(
                    'proxima_nova_semiBold',
                    16,
                    1.8,
                    18,
                    '1.556',
                ),
                '.mp-p3': typeStyle(
                    'proxima_nova_regular',
                    14,
                    1.6,
                    16,
                    '1.625',
                ),
                '.mp-p3-semi': typeStyle(
                    'proxima_nova_semiBold',
                    14,
                    1.6,
                    16,
                    '1.625',
                ),
                '.mp-body': typeStyle(
                    'proxima_nova_regular',
                    16,
                    1.8,
                    18,
                    '1.556',
                ),
            })
        }),
        plugin(({ addComponents }) => {
            const colWidth = 86
            const gutter = 24
            const columns = 12
            const colStyles = Object.fromEntries(
                Array.from({ length: columns }, (_, index) => {
                    const span = index + 1
                    const width = `calc(${colWidth}px * ${span} + ${gutter}px * ${span - 1})`
                    return [
                        `.mp-col-${span}`,
                        {
                            flex: `0 0 ${width}`,
                            maxWidth: width,
                        },
                    ]
                }),
            )

            addComponents({
                '.mp-row': {
                    display: 'flex',
                    flexWrap: 'wrap',
                    columnGap: `${gutter}px`,
                    rowGap: `${gutter}px`,
                },
                '.mp-col': {
                    flex: `0 0 ${colWidth}px`,
                    maxWidth: `${colWidth}px`,
                },
                ...colStyles,
            })
        }),
    ],
}
