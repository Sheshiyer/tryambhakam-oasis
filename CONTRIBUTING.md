# Contributing to Tryambakam OASIS

Thank you for your interest in contributing to the Tryambakam OASIS project! This document provides guidelines for contributors.

## 🚀 Getting Started

### Prerequisites

- [Bun](https://bun.sh) (latest version)
- Basic knowledge of HTML, CSS, and JavaScript

### Setup

```bash
# Clone the repository
git clone https://github.com/tryambakam-oasis/website.git
cd website

# Install dependencies
bun install

# Start development
bun run dev
```

## 📝 Development Workflow

1. **Create a feature branch**: `git checkout -b feature/amazing-feature`
2. **Make your changes**
3. **Format code**: `bun run format`
4. **Lint code**: `bun run lint`
5. **Test locally**: `bun run preview`
6. **Commit changes**: `git commit -m 'Add amazing feature'`
7. **Push to branch**: `git push origin feature/amazing-feature`
8. **Create Pull Request**

## 🎨 Code Style

### HTML

- Use semantic HTML5 elements
- Maintain accessibility standards (WCAG)
- Keep indentation consistent (2 spaces)

### CSS

- Use CSS custom properties for theming
- Follow BEM methodology for class naming
- Mobile-first responsive design

### JavaScript

- Use modern ES6+ features
- Prefer functional programming where appropriate
- Keep functions small and focused (< 30 lines)
- Use descriptive variable and function names

## 🧠 Philosophy

> "You are the code, the coder, the runtime of coordination itself." - Tryambakam OASIS

### Core Principles

- **Witness Awareness**: Code with consciousness
- **Compassionate Design**: User experience matters
- **Transformative Impact**: Every change should serve transformation
- **Lightweight Performance**: No unnecessary complexity

## 📦 Project Structure

```
tryambakam-oasis/
├── index.html              # Main landing page
├── css/
│   └── base.css           # Core styles and animations
├── js/
│   ├── index.js           # Main application entry
│   ├── shader.js          # WebGL accretion shader
│   └── [modules...]       # Feature modules
├── img/                   # Static images
└── assets/                # 3D models and assets
```

## 🔧 Available Scripts

- `bun run dev` - Start development server
- `bun run build` - Build for production
- `bun run preview` - Build and serve locally
- `bun run lint` - Run ESLint
- `bun run format` - Format with Prettier
- `bun run clean` - Clean build artifacts

## 🎯 Key Areas for Contribution

### High Priority

- Performance optimization
- Accessibility improvements
- Mobile responsiveness
- Content updates and refinements

### Medium Priority

- Additional interactive features
- Animation enhancements
- SEO improvements
- Documentation

### Low Priority

- New page designs
- Advanced shader effects
- Integration with external APIs

## 📋 Pull Request Guidelines

### Before Submitting

- [ ] Code is formatted (`bun run format`)
- [ ] Code passes linting (`bun run lint`)
- [ ] Changes tested locally (`bun run preview`)
- [ ] No console errors or warnings
- [ ] Mobile responsive design verified

### PR Description

- Clearly describe the changes
- Include screenshots for UI changes
- Reference any related issues
- Explain the reasoning behind technical decisions

## 🎉 Recognition

Contributors will be recognized in the project README and community acknowledgments. Your work helps transform consciousness through code.

## 📞 Questions?

Feel free to open an issue or discussion for questions about contributing.

---

**"The journey begins where infinite space meets infinite compassion."**
