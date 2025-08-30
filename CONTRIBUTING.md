# Contributing to CalScan AI

Thank you for your interest in contributing to CalScan AI! This document provides guidelines and instructions for contributing to the project.

## 🎯 Getting Started

### Prerequisites

- Node.js (v18.0.0 or higher)
- npm or yarn package manager
- Git for version control
- Basic knowledge of React, TypeScript, and Tailwind CSS

### Development Environment Setup

1. **Fork and Clone**

   ```bash
   git clone https://github.com/jakariyaa/CalScan-AI.git
   cd CalScan-AI
   ```

2. **Install Dependencies**

   ```bash
   npm install
   ```

3. **Create Development Branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

## 🏗️ Development Workflow

### 1. Code Style Guidelines

#### TypeScript

- Use strict TypeScript configuration
- Define proper types for all props and state
- Avoid `any` type - use generics or specific types
- Use interfaces for object shapes

```typescript
// Good
interface NutritionData {
  status: string;
  food: FoodItem[];
  total: MacroNutrients;
}

// Avoid
const data: any = response.data;
```

#### React Components

- Use functional components with hooks
- Follow naming conventions (PascalCase for components)
- Use proper prop destructuring
- Implement proper loading and error states

```typescript
// Good
interface ImageUploadProps {
  onImageUpload: (file: File) => void;
  isLoading?: boolean;
}

export const ImageUpload: React.FC<ImageUploadProps> = ({
  onImageUpload,
  isLoading = false,
}) => {
  // Component logic
};
```

#### Styling

- Use Tailwind CSS utility classes
- Follow the established color scheme
- Ensure responsive design
- Use consistent spacing (4px grid system)

### 2. Component Structure

Each component should follow this structure:

```
ComponentName/
├── index.ts           # Export file
├── ComponentName.tsx  # Main component
├── ComponentName.test.tsx  # Tests
└── ComponentName.stories.tsx  # Storybook stories (if applicable)
```

### 3. File Naming Conventions

- **Components**: `PascalCase.tsx`
- **Hooks**: `camelCase.ts`
- **Utilities**: `camelCase.ts`
- **Types**: `PascalCase.ts` or `types.ts`
- **Constants**: `UPPER_SNAKE_CASE.ts`

### 4. Git Commit Guidelines

Follow conventional commits format:

```
<type>(<scope>): <description>

[optional body]

[optional footer]
```

#### Types:

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or modifying tests
- `chore`: Maintenance tasks

#### Examples:

```
feat(image-upload): add drag and drop support
fix(nutrition-display): resolve macro calculation error
docs(readme): update installation instructions
```

## 🧪 Testing Guidelines

### Unit Tests

- Write tests for all utility functions
- Test component rendering and interactions
- Use React Testing Library for component tests

```typescript
// Example test
import { render, screen } from "@testing-library/react";
import { NutritionResults } from "./NutritionResults";

describe("NutritionResults", () => {
  it("renders nutrition data correctly", () => {
    const mockData = {
      /* mock data */
    };
    render(<NutritionResults data={mockData} />);

    expect(screen.getByText("Total Calories")).toBeInTheDocument();
  });
});
```

### Manual Testing

1. Test on different screen sizes
2. Test image upload with various formats
3. Test error handling scenarios
4. Test with slow network conditions

## 📋 Pull Request Process

### Before Submitting

1. **Run Tests**

   ```bash
   npm run test
   npm run lint
   ```

2. **Update Documentation**

   - Update README.md if needed
   - Add/update component documentation
   - Update API documentation

3. **Test Your Changes**
   - Test on multiple browsers
   - Test on mobile devices
   - Test edge cases

### PR Template

```markdown
## Description

Brief description of changes

## Type of Change

- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing

- [ ] Tests pass locally
- [ ] Manual testing completed
- [ ] Cross-browser testing done

## Screenshots

[If applicable, add screenshots]

## Checklist

- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] No console errors
```

## 🐛 Bug Reports

When reporting bugs, include:

### Bug Report Template

```markdown
**Bug Description**
Clear description of the bug

**Steps to Reproduce**

1. Go to '...'
2. Click on '...'
3. See error

**Expected Behavior**
What should happen

**Actual Behavior**
What actually happens

**Screenshots**
If applicable

**Environment**

- Browser: [e.g. Chrome 91]
- OS: [e.g. macOS 11.4]
- Device: [e.g. iPhone 12]

**Additional Context**
Any other relevant information
```

## 💡 Feature Requests

### Feature Request Template

```markdown
**Feature Description**
Clear description of the feature

**Problem Statement**
What problem does this solve?

**Proposed Solution**
How should this be implemented?

**Alternatives Considered**
Other approaches considered

**Additional Context**
Screenshots, examples, etc.
```

## 🔧 Development Commands

### Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build

# Code Quality
npm run lint         # Run ESLint
npm run lint:fix     # Fix ESLint issues
npm run type-check   # Run TypeScript type checking

# Testing
npm run test         # Run tests
npm run test:watch   # Run tests in watch mode
npm run test:coverage # Run tests with coverage
```

## 🎨 Design System

### Color Palette

- **Primary**: `#3b82f6` (Blue)
- **Sky**: `#0ea5e9` (Light Blue)
- **Accent**: `#f97316` (Orange)
- **Background**: `#fafafa` (Light Gray)
- **Foreground**: `#0f172a` (Dark Gray)

### Typography

- **Font Family**: System UI fonts
- **Headings**: Bold weight
- **Body**: Regular weight
- **Small Text**: 0.875rem (14px)

### Spacing

- Follow Tailwind's spacing scale (4px increments)
- Consistent padding and margins
- Responsive spacing for mobile

## 📚 Resources

### Documentation

- [React Documentation](https://reactjs.org/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Radix UI Documentation](https://radix-ui.com/docs)

### Tools

- [React DevTools](https://chrome.google.com/webstore/detail/react-developer-tools/fmkadmapgofadopljbjfkapdkoienihi)
- [TypeScript Playground](https://www.typescriptlang.org/play)
- [Tailwind CSS IntelliSense](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss)

## 🤝 Code Review Process

### Review Checklist

- [ ] Code follows style guidelines
- [ ] Tests are included and passing
- [ ] Documentation is updated
- [ ] No security vulnerabilities
- [ ] Performance considerations addressed
- [ ] Accessibility best practices followed

### Review Guidelines

- Be constructive and helpful
- Explain the "why" behind suggestions
- Approve when ready, request changes when needed
- Test the changes locally when possible

## 📞 Getting Help

### Communication Channels

- **GitHub Issues**: For bug reports and feature requests
- **Discussions**: For questions and general discussion
- **Pull Requests**: For code review and collaboration

### Getting Help

1. Check existing issues and documentation
2. Create a detailed issue with reproduction steps
3. Be patient and respectful in communications
4. Provide feedback on solutions

## 🏆 Recognition

Contributors will be recognized in:

- README.md contributors section
- Release notes
- Project documentation

Thank you for contributing to CalScan AI! Your efforts help make nutrition analysis more accessible to everyone.
