# React Components Assignment

A React project with TypeScript and TailwindCSS featuring two reusable components: InputField and DataTable.

## Components

### InputField
A flexible input component with validation states, multiple variants, and accessibility features.

### DataTable
A data table component with sorting, row selection, and loading states.

## Getting Started

1. Install dependencies:
\`\`\`bash
npm install
\`\`\`

2. Run the development server:
\`\`\`bash
npm run dev
\`\`\`

3. Run Storybook:
\`\`\`bash
npm run storybook
\`\`\`

4. Run tests:
\`\`\`bash
npm test
\`\`\`

## Project Structure

\`\`\`
src/
├── components/
│   ├── InputField/
│   │   ├── InputField.tsx
│   │   ├── InputField.test.tsx
│   │   ├── InputField.stories.tsx
│   │   └── index.ts
│   └── DataTable/
│       ├── DataTable.tsx
│       ├── DataTable.test.tsx
│       ├── DataTable.stories.tsx
│       └── index.ts
├── types/
│   └── index.ts
└── App.tsx
\`\`\`

## Features

- TypeScript with proper typing
- Responsive design
- Accessibility (ARIA labels)
- Modern styling with TailwindCSS
- Comprehensive tests
- Storybook documentation
