# Quiz Application

Vibe coded quiz app built with Tanstack neobrutalist design.

## Features

- 🎯 **Interactive Quiz Interface** - Clean, responsive design with progress tracking
- 📊 **Smart Scoring System** - Configurable score bands with personalised feedback
- 🔄 **Navigation Controls** - Move between questions, review answers, and track progress
- 📱 **Mobile Responsive** - Optimised for all device sizes
- ⚙️ **Fully Configurable** - Easy quiz customization via JSON configuration

## Tech Stack

- **Frontend Framework**: React 19 with TypeScript
- **Routing**: TanStack Router
- **State Management**: Zustand
- **Styling**: Tailwind CSS v4 with shadcn/ui components and a neobrutilist theme
- **Build Tool**: Vite
- **Package Manager**: Bun

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (recommended) or Node.js 18+

### Installation

1. Clone the repository and navigate to the project directory
2. Install dependencies:

```bash
bun install
```

3. Start the development server:

```bash
bun dev
```

The application will be available at `http://localhost:3000`.

### Alternative Commands

```bash
# Start development server
bun start

# Build for production
bun run build

# Preview production build
bun run serve
```

## Configuration

### Quiz Configuration

The quiz is configured through the `/public/quiz-config.json` file. This JSON file defines:

- **Quiz metadata** (title, subtitle)
- **Questions and answers**
- **Score bands and feedback**

#### Basic Structure

```json
{
  "title": "Your Quiz Title",
  "subtitle": "Optional subtitle description",
  "questions": [
    {
      "title": "Your question text?",
      "options": [
        {
          "label": "Option 1",
          "value": 0
        },
        {
          "label": "Correct Option",
          "value": 1
        }
      ]
    }
  ],
  "scoreBands": [
    {
      "minPercentage": 0,
      "maxPercentage": 39.99,
      "label": "Beginner",
      "description": "Keep learning!"
    }
  ]
}
```

#### Question Format

Each question must have:
- `title`: The question text
- `options`: Array of possible answers
  - `label`: Display text for the option
  - `value`: Score value (1 for correct, 0 for incorrect)

#### Score Bands

Define performance categories based on percentage scores:
- `minPercentage`: Minimum score for this band
- `maxPercentage`: Maximum score for this band
- `label`: Category name (e.g., "Expert", "Beginner")
- `description`: Optional feedback message

### Component Configuration

The application uses shadcn/ui components configured in `components.json`:

- **Style**: New York style theme
- **Base Color**: Zinc
- **CSS Variables**: Enabled for easy theming
- **Icon Library**: Lucide React

## Project Structure

```
src/
├── components/ui/          # shadcn/ui components
├── config/                 # TypeScript configuration files
├── hooks/                  # Custom React hooks
├── lib/                    # Utility functions
├── pages/                  # Route components
│   ├── quiz/              # Quiz-related components
│   └── results/           # Results page components
└── stores/                # Zustand state management
```

## Development

### Available Scripts

```bash
# Development
bun dev                    # Start development server on port 3000

# Building
bun run build              # Build for production
bun run serve              # Preview production build

# Code Quality
bun run lint               # Run ESLint
bun run format             # Run Prettier
bun run check              # Format and lint fix

# Testing
bun run test               # Run test suite
```

### Adding UI Components

This project uses shadcn/ui components. Add new components with:

```bash
bunx shadcn@latest add [component-name]
```

### Linting & Formatting

The project uses ESLint with TanStack's configuration and Prettier for code formatting. The `check` script will automatically format and fix common issues.

## Customization

### Theming

Modify the color scheme by editing:
- `components.json` - Base color configuration
- `src/styles.css` - CSS custom properties
- Tailwind classes throughout components

### Adding Questions

1. Edit `/public/quiz-config.json`
2. Add questions following the established format
3. Ensure at least one option per question has `"value": 1`
4. Update score bands if needed

### Custom Scoring

Modify score bands in the configuration file to create custom performance categories with personalized feedback messages.