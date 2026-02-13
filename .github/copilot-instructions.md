# DECOR Project - GitHub Copilot Instructions

## Project Overview

DECOR is a high-performance React TypeScript e-commerce website for decoration products, built with Vite and Tailwind CSS. The project emphasizes speed, performance optimization, and clean code standards.

## Project Setup

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite (ultra-fast bundler)
- **Styling**: Tailwind CSS + PostCSS
- **Package Manager**: npm
- **Node Version**: 24.13.0+

## Development Guidelines

### Code Standards

1. **Components**: Use functional components with hooks
2. **TypeScript**: Always type your props and returns
3. **Performance**: Use `useMemo()` for expensive computations
4. **Lazy Loading**: Implement with `useIntersectionObserver` hook
5. **Styling**: Use Tailwind classes (no inline styles unless necessary)

### File Organization

```
src/
├── components/         # Reusable UI components
├── pages/             # Page-level components
├── hooks/             # Custom React hooks
├── types/             # TypeScript interfaces
├── utils/             # Helper functions
├── styles/            # Global CSS
```

### Running the Project

```bash
# Development server
npm run dev

# Production build
npm run build

# Preview build
npm run preview
```

## Component Patterns

### New Components Should:

1. Be exported in `src/components/index.ts`
2. Have clear, typed props interfaces
3. Use semantic HTML
4. Include ARIA labels for accessibility
5. Be responsive (mobile-first approach)

### Example Component Structure

```typescript
interface ComponentProps {
  title: string;
  onAction?: () => void;
}

const Component: FC<ComponentProps> = ({ title, onAction }) => {
  return (
    <div className="...">
      {/* Component content */}
    </div>
  );
};

export default Component;
```

## Performance Optimization

- **Image Loading**: Use `lazy` attribute and implement IntersectionObserver
- **Code Splitting**: Vite handles this automatically
- **Bundle Size**: Monitor with `npm run build` output
- **Memoization**: Use `useMemo` for heavy computations

## Tailwind Color Palette

```
primary: #8B6F47   (Brown)
secondary: #D4845A (Orange)
accent: #F5F5F5    (Light Gray)
dark: #2D2D2D      (Dark Gray)
```

## Common Tasks

### Adding a New Page

1. Create component in `src/pages/`
2. Import components from `src/components/`
3. Use `useMemo` for static data
4. Update `App.tsx` with routing if needed

### Adding a New Component

1. Create in `src/components/`
2. Define TypeScript props interface
3. Export in `src/components/index.ts`
4. Add to relevant pages

### Styling

- Use Tailwind utility classes
- Custom styles in `src/styles/global.css`
- Define component utilities in `@layer components`

## Testing & Building

Before committing:

1. Run `npm run build` to check for errors
2. Run `npm run preview` to test production build
3. Check for TypeScript errors (should have none)
4. Test responsive design across breakpoints

## Important Files

- `vite.config.ts` - Build configuration
- `tailwind.config.js` - Tailwind customization
- `tsconfig.json` - TypeScript settings
- `src/styles/global.css` - Global styles
- `src/types/index.ts` - Shared types

## Dependencies

Core dependencies are already installed. To add new packages:

```bash
npm install <package-name>
```

Development dependencies:
```bash
npm install -D <package-name>
```

## Notes

- This is a Vite + React project optimized for speed
- No backend API implemented yet (mock data used)
- Images use placeholders - replace with real images
- Project is production-ready but can scale with routing solutions like React Router if needed
