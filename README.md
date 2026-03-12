# Nexus AI - AI Agency Landing Page

A modern, high-end landing page for an AI agency featuring a stunning Bento Grid layout, dark theme, and smooth animations.

![Nexus AI Preview](https://via.placeholder.com/1200x630/0a0a0f/6366f1?text=Nexus+AI+Landing+Page)

## ✨ Features

- **Modern Bento Grid Layout** - Asymmetric cards of varying sizes inspired by Apple and modern design trends
- **Dark Mode Theme** - Professional dark aesthetic with vibrant accent colors
- **Smooth Animations** - Scroll-triggered animations, hover effects, and particle backgrounds
- **Fully Responsive** - Looks great on desktop, tablet, and mobile devices
- **No Dependencies** - Built with plain HTML, CSS, and JavaScript

## 📁 Project Structure

```
ai-agency-landing/
├── index.html          # Main HTML file
├── css/
│   ├── styles.css      # Main styles (variables, layout, typography)
│   ├── components.css  # Reusable components (buttons, cards, forms)
│   └── animations.css  # Animation keyframes and classes
├── js/
│   ├── main.js         # Main JavaScript (navigation, particles, forms)
│   └── animations.js   # Animation logic and controllers
├── assets/             # Images and icons (placeholder)
└── README.md          # This file
```

## 🚀 Getting Started

1. Clone the repository:
```bash
git clone https://github.com/your-username/ai-agency-landing.git
cd ai-agency-landing
```

2. Open `index.html` in your browser:
```bash
# Simply open the file
start index.html

# Or use a local server
npx serve .
```

## 🎨 Design System

### Colors

| Color | Hex | Usage |
|-------|-----|-------|
| Background Primary | `#0a0a0f` | Main background |
| Background Secondary | `#12121a` | Section backgrounds |
| Accent Primary | `#6366f1` | Primary actions, gradients |
| Accent Secondary | `#a855f7` | Gradient endpoints |
| Success | `#10b981` | Success states |
| Warning | `#f59e0b` | Warning states |

### Typography

- **Display Font**: Space Grotesk (headings)
- **Body Font**: Inter (body text)

### Key Design Elements

- Glass morphism cards with backdrop blur
- Gradient text effects
- Subtle grid patterns
- Glowing ambient effects
- Floating particles

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: < 768px

## 🛠️ Customization

### Changing Colors

Edit the CSS variables in `css/styles.css`:

```css
:root {
    --color-bg-primary: #0a0a0f;
    --color-accent-primary: #6366f1;
    --color-accent-secondary: #a855f7;
    /* ... more variables */
}
```

### Adding New Services

1. Open `index.html`
2. Find the Services section (`.bento-grid`)
3. Add a new `.bento-card` div with appropriate size class:
   - `bento-card-large` - Spans 2 columns
   - `bento-card-medium` - Single column
   - `bento-card-small` - Single column, compact

### Modifying Animations

Edit CSS keyframes in `css/animations.css` or JavaScript in `js/animations.js`.

## 📄 License

MIT License - Feel free to use this project for any purpose.

## 🙏 Credits

- Design inspiration from [Aceternity UI](https://ui.aceternity.com) and [One Page Love](https://onepagelove.com)
- Fonts: [Inter](https://fonts.google.com/specimen/Inter) and [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) from Google Fonts

---

Built with ❤️ for the future of AI