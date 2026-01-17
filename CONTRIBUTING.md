# Contributing to FarmEquip

We love contributions! Here's how to get started:

## Development Setup

1. Fork the repository
2. Clone your fork
3. Create a new branch for your feature
4. Install dependencies: `npm install`
5. Create `.env.local` with your development credentials
6. Run dev server: `npm run dev`

## Code Standards

### JavaScript/TypeScript
- Use TypeScript for all new code
- Follow existing code style
- Use meaningful variable names
- Add comments for complex logic
- Keep functions focused and small

### React Components
- Use functional components
- Use hooks instead of classes
- Keep components reusable
- Add PropTypes or TypeScript interfaces
- Maintain component documentation

### Database Queries
- Use parameterized queries
- Avoid N+1 queries
- Add appropriate indexes
- Document query purpose
- Test query performance

## Commit Guidelines

```
type(scope): subject

body (optional)
footer (optional)
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Code style
- `refactor`: Code refactoring
- `test`: Tests
- `chore`: Build/dependency updates

**Example:**
```
feat(booking): add dispute resolution feature

- Add dispute creation UI
- Add dispute resolution workflow
- Add admin dispute dashboard

Closes #123
```

## Testing

Before submitting a PR:

```bash
# Run linting
npm run lint

# Test the feature manually
npm run dev

# Check for console errors
# Verify functionality in browser
```

## Pull Request Process

1. Update README/docs if needed
2. Add meaningful PR title and description
3. Reference related issues
4. Wait for code review
5. Make requested changes
6. Ensure all checks pass
7. Merge when approved

## Reporting Issues

**Bug Report Template:**
- Description of bug
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots if applicable
- Environment details

**Feature Request Template:**
- Description of feature
- Use case/benefit
- Possible implementation
- Additional context

## Code Review Standards

- Check code quality
- Verify functionality
- Ensure security
- Test edge cases
- Validate performance
- Review documentation

## Questions?

- Open a GitHub Issue
- Start a Discussion
- Contact maintainers
- Check existing documentation

Thank you for contributing to FarmEquip!
