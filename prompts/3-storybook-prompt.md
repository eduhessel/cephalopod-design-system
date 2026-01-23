# Storybook Component Documentation Prompt

## Component
**Name:** [COMPONENT NAME]  
**Type:** shadcn/ui | customized | custom  

---

## Goal

Create a **complete, production-ready Storybook documentation** for this component.

This Storybook must:
- Act as the **single source of truth**
- Be usable by **designers, developers, and stakeholders**
- Fully document **variants, states, props, and edge cases**
- Follow **Design System, shadcn/ui, and accessibility best practices**

---

## File Structure

Create the Storybook file at:
components/[component-name]/[component-name].stories.tsx


Use:
- React + TypeScript
- Storybook CSF format
- Autodocs enabled

---

## 1. Meta Configuration

Define the Storybook meta with:

- `title`: `Design System / Components / [Component Name]`
- `component`: [Component Reference]
- `tags`: `["autodocs"]`
- `parameters`:
  - `layout`: `centered` or `fullscreen`
  - `controls`: enabled
  - `docs.description.component`: short component description

---

## 2. Primary Story (Default Usage)

Create a `Primary` story that represents:

- The most common and recommended usage
- Default variant and size
- Default state

Include:
- Children or content
- Minimal props
- Clean visual appearance

This story is the **reference implementation**.

---

## 3. Variants Showcase

Create a `Variants` story displaying:

- All visual variants side by side  
  (e.g. `default`, `primary`, `secondary`, `destructive`, `outline`, `ghost`)
- Clear labels for each variant
- Consistent layout for comparison

If variants are not explicitly defined, infer them based on:
- shadcn/ui patterns
- Tailwind + CSS variable conventions

---

## 4. Sizes Showcase

If the component supports sizes, create a `Sizes` story showing:

- All supported sizes (`sm`, `md`, `lg`, etc.)
- Identical content for visual comparison
- Proper spacing and alignment

---

## 5. States Showcase

Create a `States` story covering:

- Default
- Hover (simulated if needed)
- Focus-visible
- Active
- Disabled
- Loading (if applicable)
- Error (for form-related components)

Document how each state is triggered.

---

## 6. Playground (Interactive Controls)

Create a `Playground` story that:

- Exposes all public props via Storybook Controls
- Uses sensible default values
- Allows safe experimentation
- Reflects real usage scenarios

This story should be fully interactive.

---

## 7. Accessibility

Add an `Accessibility` section including:

- Keyboard navigation behavior
- Focus order and focus-visible styles
- ARIA roles and attributes
- Screen reader considerations
- Contrast and readability notes

Mention any WCAG-related considerations if applicable.

---

## 8. Usage Examples

Create a `UsageExamples` story showing the component:

- Inside a Card
- Inside a Form
- Within a Layout or Container
- Composed with other Design System components

Examples must reflect **real product usage**, not isolated UI.

---

## 9. Do & Don’t (Optional)

If relevant, include guidance:

### Do
- Correct variant usage
- Proper spacing and alignment
- Accessible configurations

### Don’t
- Anti-patterns
- Accessibility issues
- Visual misuse or incorrect context

---

## 10. Documentation Notes

Include documentation for:

- Import statement
- Required vs optional props
- Default prop values
- When to use this component
- When NOT to use this component
- Related components (links)

---

## Output Checklist

Ensure that:

- All stories compile without errors
- All props are documented
- Visual output matches the Design System
- No hardcoded colors or spacing values
- Tailwind classes reference CSS variables
- Component follows shadcn/ui patterns

---

## Quality Standard

This Storybook must be good enough to:

- Be used by a new developer without guidance
- Replace external documentation
- Be presented to clients as Design System proof of quality