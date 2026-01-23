<div align="center">

  # Cephalopod Design System
  
  **A premium, high-performance, and highly customizable React design system built with Tailwind CSS v4 and Radix UI.**

  [![Storybook](https://img.shields.io/badge/-Storybook-FF4785?style=for-the-badge&logo=storybook&logoColor=white)](https://storybook.js.org/)
  [![React](https://img.shields.io/badge/-React-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
  [![Tailwind CSS](https://img.shields.io/badge/-Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
</div>

---

## 🌊 Overview

**Cephalopod** is a modern design system designed for speed, flexibility, and visual excellence. Just like its namesake, it is adaptable, intelligent, and capable of fitting into any environment. It provides a comprehensive set of accessible, high-quality components that allow developers to build stunning user interfaces in record time.

## ✨ Key Features

- 🚀 **Tailwind CSS v4**: Leveraging the latest features of Tailwind for ultra-fast styling and modern CSS capabilities.
- 🧩 **Radix UI Primitives**: Built on top of accessible, unstyled primitives to ensure the best user experience for everyone.
- 🎨 **Premium Aesthetics**: Curated color palettes, smooth transitions, and a focus on visual hierarchy.
- 📚 **Storybook Documentation**: Interactive playground for every component with detailed usage examples.
- 📱 **Fully Responsive**: Every component is designed to look great on any screen size.
- ♿ **Accessible**: Follows WAI-ARIA best practices out of the box.

---

## 🛠️ Component Library

The library is organized into logical categories for easy discovery and maintenance:

### ⚡ Actions
Interactive elements that trigger events or state changes.
- **Button**: Versatile button with multiple variants and sizes.
- **Button Variants**: Specialized buttons (Group, Compact, Fancy, Link).
- **Toggle**: Two-state button for binary choices.
- **Toggle Group**: A set of two-state buttons.

### 📝 Forms
Components for user input and data collection.
- **Input**: Standard text input with support for icons and states.
- **Checkbox**: Boolean selection component.
- **Label**: Accessible labels for form controls.
- **Switch**: Visual toggle for binary settings.
- **Select**: Customizable dropdown selection.
- **Slider**: Range selection with a draggable handle.
- **Textarea**: Multi-line text input.
- **Radio Group**: Mutually exclusive selection set.
- **Calendar**: Date selection interface.
- **Color Picker**: Visual color selection tool.
- **Date Picker**: Popover calendar for date input.
- **Digit Input**: Specialized input for codes and OTPs.
- **File Upload**: Drag-and-drop file selection with progress tracking.
- **Segmented Control**: Linear set of mutually exclusive buttons.

### 📊 Data Display
Components for presenting information clearly and effectively.
- **Accordion**: Vertically collapsing content panels.
- **Avatar**: Visual representation of a user or entity.
- **Avatar Group**: Stacked or compact display of multiple avatars.
- **Badge**: Small status indicators and tags.
- **Banner**: Prominent messages for global or contextual alerts.
- **Card**: Flexible container for grouping related content.
- **Data Table**: Powerful table with sorting, filtering, and pagination.
- **Kbd**: Visual representation of keyboard shortcuts.
- **Progress**: Linear progress indicator with smooth animations.
- **Progress Circle**: Circular progress indicator for compact spaces.
- **Rating**: Star-based rating component.
- **Separator**: Visual divider for content sections.
- **Stepper**: Progress tracker for multi-step workflows.
- **Tabs**: Layered content sections displayed one at a time.
- **Table**: Semantic HTML table with modern styling.

### 🔔 Feedback
Indicators that provide information about actions or system state.
- **Alert**: Contextual feedback messages (Success, Error, Info).
- **Notification**: Toast-style alerts for transient messages.
- **Sonner**: High-performance toast notifications.

### 🧭 Navigation
Components for moving through the application.
- **Breadcrumb**: Hierarchical navigation path.
- **Pagination**: Controls for navigating through multi-page content.

### 🖼️ Overlay
Components that appear over the main content.
- **Dialog**: Modal windows for focused interactions.
- **Drawer**: Sliding panels from the edge of the screen.
- **Popover**: Contextual overlays triggered by an element.
- **Tooltip**: Brief information on hover or focus.
- **Dropdown Menu**: List of actions or options in a popover.
- **Command**: Powerful command palette for search and actions.

### 🔡 Typography
- **Hint**: Subtle helper text for additional context.

---

## 🚀 Getting Started

### Installation

```bash
npm install
```

### Running Storybook

Explore the components and their documentation locally:

```bash
npm run storybook
```

### Development Build

```bash
npm run dev
```

---

## 📐 Architecture

Cephalopod follows a modular architecture:

- `src/components/`: Categorized component library.
- `src/lib/`: Utility functions and shared logic.
- `src/index.css`: Global styles and Tailwind v4 configuration.
- `src/app/styleguide/`: Live styleguide pages for visual verification.

---

## 📄 License

Cephalopod Design System is provided under a **Source Available & Commercial License**. 

- **Internal Use**: You can use the system for development and testing.
- **Contributions**: Pull Requests are welcome!
- **Commercial Use**: A commercial license is required for production use or for creating derivative products.

See the [LICENSE](LICENSE) file for full details.