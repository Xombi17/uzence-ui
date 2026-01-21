# Uzence UI - Button Component

A modern, accessible Button component built from scratch using **React**, **TypeScript**, and **Tailwind CSS**. Documented with **Storybook**.

## 🚀 Features

- **4 Variants**: Primary, Secondary, Outline, Ghost
- **3 Sizes**: Small (sm), Medium (md), Large (lg)
- **States**: Normal, Disabled, Loading (with spinner)
- **Icons**: Left and right icon support
- **Accessible**: Built with ARIA attributes
- **Fully Typed**: Complete TypeScript support

## 📦 Tech Stack

- React 18
- TypeScript
- Tailwind CSS
- Storybook 10
- Vite

## 🛠️ Getting Started

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
```

### Run Storybook

```bash
npm run storybook
```

### Build for production

```bash
npm run build
```

### Build Storybook

```bash
npm run build-storybook
```

## 📖 Usage

```tsx
import { Button } from './components/Button'

// Basic usage
<Button>Click Me</Button>

// With variant
<Button variant="primary">Primary Button</Button>
<Button variant="secondary">Secondary Button</Button>
<Button variant="outline">Outline Button</Button>
<Button variant="ghost">Ghost Button</Button>

// With size
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>

// With states
<Button disabled>Disabled</Button>
<Button loading>Loading...</Button>

// With icons
<Button leftIcon={<PlusIcon />}>Add Item</Button>
<Button rightIcon={<ArrowIcon />}>Next</Button>
```

## 🎨 Button Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'primary' \| 'secondary' \| 'outline' \| 'ghost'` | `'primary'` | Visual style |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Button size |
| `disabled` | `boolean` | `false` | Disable button |
| `loading` | `boolean` | `false` | Show loading spinner |
| `leftIcon` | `ReactNode` | - | Icon on left |
| `rightIcon` | `ReactNode` | - | Icon on right |
| `onClick` | `() => void` | - | Click handler |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | Button type |
| `className` | `string` | - | Additional CSS classes |

## 📁 Project Structure

```
uzence-ui/
├── src/
│   ├── components/
│   │   └── Button/
│   │       ├── Button.tsx          # Main component
│   │       ├── Button.stories.tsx  # Storybook stories
│   │       └── index.ts            # Exports
│   ├── index.ts                    # Library entry
│   ├── index.css                   # Tailwind styles
│   └── main.tsx                    # Demo page
├── .storybook/                     # Storybook config
├── package.json
└── README.md
```

## 🔗 Links

- **Storybook Preview**: [View on Vercel](#) _(deploy link here)_
- **GitHub Repository**: [View on GitHub](#)

## 📝 License

MIT

---

Built with ❤️ for Uzence Design Studio Internship
