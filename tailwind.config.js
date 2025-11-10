module.exports = {
    theme: {
        extend: {
            colors: {
                bg: 'rgb(var(--color-bg) / <alpha-value>)',
                card: 'rgb(var(--color-bg-card) / <alpha-value>)',
                border: 'rgb(var(--color-border) / <alpha-value>)',
                text: {
                    DEFAULT: 'rgb(var(--color-text) / <alpha-value>)',
                    muted: 'rgb(var(--color-text-muted) / <alpha-value>)',
                },
                primary: {
                    DEFAULT: 'rgb(var(--color-primary) / <alpha-value>)',
                    hover: 'rgb(var(--color-primary-hover) / <alpha-value>)',
                    bg: 'rgb(var(--color-primary-bg) / <alpha-value>)',
                },
                danger: {
                    bg: 'rgb(var(--color-danger-bg) / <alpha-value>)',
                    border: 'rgb(var(--color-danger-border) / <alpha-value>)',
                    text: 'rgb(var(--color-danger-text) / <alpha-value>)',
                },
            },
        },
    },
};
