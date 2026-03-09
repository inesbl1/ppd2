# Component APIs

<cite>
**Referenced Files in This Document**
- [button.tsx](file://src/components/ui/button.tsx)
- [input.tsx](file://src/components/ui/input.tsx)
- [form.tsx](file://src/components/ui/form.tsx)
- [dialog.tsx](file://src/components/ui/dialog.tsx)
- [card.tsx](file://src/components/ui/card.tsx)
- [select.tsx](file://src/components/ui/select.tsx)
- [table.tsx](file://src/components/ui/table.tsx)
- [tabs.tsx](file://src/components/ui/tabs.tsx)
- [badge.tsx](file://src/components/ui/badge.tsx)
- [avatar.tsx](file://src/components/ui/avatar.tsx)
- [switch.tsx](file://src/components/ui/switch.tsx)
- [checkbox.tsx](file://src/components/ui/checkbox.tsx)
- [radio-group.tsx](file://src/components/ui/radio-group.tsx)
- [slider.tsx](file://src/components/ui/slider.tsx)
- [textarea.tsx](file://src/components/ui/textarea.tsx)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [Dependency Analysis](#dependency-analysis)
7. [Performance Considerations](#performance-considerations)
8. [Troubleshooting Guide](#troubleshooting-guide)
9. [Conclusion](#conclusion)
10. [Appendices](#appendices)

## Introduction
This document provides comprehensive component API documentation for the Kimi Agent application’s UI library. It covers each component’s props interface, default values, event handlers, slots, variants, sizes, styling customization, accessibility attributes, composition patterns, and integration examples. The goal is to enable developers to use components consistently, compose them effectively, and maintain accessibility and performance.

## Project Structure
The UI components are organized under src/components/ui and grouped by semantic categories such as form controls, overlays, data display, and layout containers. Each component file exports one or more subcomponents that collectively form a cohesive design system.

```mermaid
graph TB
subgraph "UI Components"
B["Button"]
I["Input"]
F["Form (Form/FormLabel/FormControl/FormMessage)"]
D["Dialog (Dialog*/Content/Header/Footer)"]
C["Card (Card*/Header/Title/Description/Content/Footer)"]
S["Select (Select*/Trigger/Content/Item)"]
T["Table (Table*/Header/Body/Footer/Row/Cell/Caption)"]
TAB["Tabs (Tabs*/List/Trigger/Content)"]
BAD["Badge"]
AV["Avatar (Avatar*/Image/Fallback)"]
SW["Switch"]
CB["Checkbox"]
RG["RadioGroup (Items)"]
SL["Slider"]
TA["Textarea"]
end
```

**Section sources**
- [button.tsx](file://src/components/ui/button.tsx#L1-L63)
- [input.tsx](file://src/components/ui/input.tsx#L1-L22)
- [form.tsx](file://src/components/ui/form.tsx#L1-L168)
- [dialog.tsx](file://src/components/ui/dialog.tsx#L1-L142)
- [card.tsx](file://src/components/ui/card.tsx#L1-L93)
- [select.tsx](file://src/components/ui/select.tsx#L1-L189)
- [table.tsx](file://src/components/ui/table.tsx#L1-L115)
- [tabs.tsx](file://src/components/ui/tabs.tsx#L1-L67)
- [badge.tsx](file://src/components/ui/badge.tsx#L1-L47)
- [avatar.tsx](file://src/components/ui/avatar.tsx#L1-L52)
- [switch.tsx](file://src/components/ui/switch.tsx#L1-L32)
- [checkbox.tsx](file://src/components/ui/checkbox.tsx#L1-L33)
- [radio-group.tsx](file://src/components/ui/radio-group.tsx#L1-L46)
- [slider.tsx](file://src/components/ui/slider.tsx#L1-L64)
- [textarea.tsx](file://src/components/ui/textarea.tsx#L1-L19)

## Core Components
This section summarizes the primary UI components and their roles in the design system.

- Button: Base action element with variants and sizes; supports rendering as a child via a slot.
- Input: Text input with focus and invalid states; integrates with form validation.
- Form: Composition helpers for react-hook-form with accessible labeling and error messaging.
- Dialog: Modal overlay system with portal rendering, close button, header/footer, and title/description.
- Card: Semantic container with header, title, description, content, footer, and optional action area.
- Select: Single/multi-value selection with trigger, content, viewport, items, separators, and scroll buttons.
- Table: Scrollable table wrapper with standardized header/body/footer rows and cells.
- Tabs: Tabbed interface with list, triggers, and content areas.
- Badge: Lightweight indicator with variants.
- Avatar: Image with fallback and container.
- Switch: Toggle control with accessible states.
- Checkbox: Two-state selection with indicator.
- RadioGroup: Exclusive selection with indicator.
- Slider: Range or single-handle slider with track and thumb(s).
- Textarea: Multiline text input with focus and invalid states.

**Section sources**
- [button.tsx](file://src/components/ui/button.tsx#L39-L62)
- [input.tsx](file://src/components/ui/input.tsx#L5-L19)
- [form.tsx](file://src/components/ui/form.tsx#L19-L167)
- [dialog.tsx](file://src/components/ui/dialog.tsx#L7-L141)
- [card.tsx](file://src/components/ui/card.tsx#L5-L92)
- [select.tsx](file://src/components/ui/select.tsx#L7-L188)
- [table.tsx](file://src/components/ui/table.tsx#L5-L114)
- [tabs.tsx](file://src/components/ui/tabs.tsx#L8-L66)
- [badge.tsx](file://src/components/ui/badge.tsx#L28-L46)
- [avatar.tsx](file://src/components/ui/avatar.tsx#L6-L51)
- [switch.tsx](file://src/components/ui/switch.tsx#L8-L31)
- [checkbox.tsx](file://src/components/ui/checkbox.tsx#L9-L32)
- [radio-group.tsx](file://src/components/ui/radio-group.tsx#L9-L45)
- [slider.tsx](file://src/components/ui/slider.tsx#L8-L63)
- [textarea.tsx](file://src/components/ui/textarea.tsx#L5-L18)

## Architecture Overview
The components are built with:
- Radix UI primitives for accessibility and keyboard navigation.
- Class Variance Authority (CVA) for variant and size systems.
- Utility-first Tailwind classes for styling.
- React contexts and slots for composition and form integration.

```mermaid
graph TB
U["Utilities<br/>cn(...)"] --> BTN["Button"]
U --> INP["Input"]
U --> DLG["Dialog Content"]
U --> SEL["Select Trigger/Content"]
U --> TABS["Tabs"]
U --> CARD["Card"]
U --> FORM["Form Provider/Context"]
BTN --- V["Variants & Sizes"]
SEL --- PRIM["Radix Select Primitives"]
DLG --- PRIM2["Radix Dialog Primitives"]
TABS --- PRIM3["Radix Tabs Primitives"]
FORM --- RHF["react-hook-form"]
```

**Diagram sources**
- [button.tsx](file://src/components/ui/button.tsx#L7-L37)
- [input.tsx](file://src/components/ui/input.tsx#L10-L15)
- [dialog.tsx](file://src/components/ui/dialog.tsx#L31-L78)
- [select.tsx](file://src/components/ui/select.tsx#L25-L86)
- [tabs.tsx](file://src/components/ui/tabs.tsx#L8-L66)
- [card.tsx](file://src/components/ui/card.tsx#L9-L15)
- [form.tsx](file://src/components/ui/form.tsx#L19-L43)

## Detailed Component Analysis

### Button
- Purpose: Primary action with consistent styling and behavior.
- Props
  - className: string
  - variant: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
  - size: "default" | "sm" | "lg" | "icon" | "icon-sm" | "icon-lg"
  - asChild: boolean
  - Additional button attributes: disabled, onClick, type, etc.
- Defaults
  - variant: "default"
  - size: "default"
  - asChild: false
- Slots
  - data-slot="button"
  - data-variant, data-size
- Accessibility
  - Inherits native button semantics; supports focus-visible ring and aria-invalid integration.
- Styling
  - Uses CVA variants and Tailwind utilities; includes focus-visible ring and disabled state.
- Usage
  - Render as a native button or wrap children using asChild.
- Example paths
  - [Button component](file://src/components/ui/button.tsx#L39-L62)

**Section sources**
- [button.tsx](file://src/components/ui/button.tsx#L39-L62)

### Input
- Purpose: Text input with focus and invalid states.
- Props
  - className: string
  - type: string (standard input type)
  - Additional input attributes: onChange, value, placeholder, etc.
- Defaults
  - None; inherits browser defaults.
- Slots
  - data-slot="input"
- Accessibility
  - Focus-visible ring; aria-invalid integration for error states.
- Styling
  - Tailwind classes for sizing, borders, transitions, and selection highlighting.
- Example paths
  - [Input component](file://src/components/ui/input.tsx#L5-L19)

**Section sources**
- [input.tsx](file://src/components/ui/input.tsx#L5-L19)

### Form (Form/FormLabel/FormControl/FormMessage/FormDescription/FormField)
- Purpose: Compose react-hook-form with accessible labels, descriptions, and messages.
- Components and Props
  - Form: Wrapper around react-hook-form FormProvider.
  - FormField: Context provider for a field.
  - FormItem: Grid container with generated id.
  - FormLabel: Accessible label bound to item id; marks error state.
  - FormControl: Slot that injects aria-* attributes and ids.
  - FormDescription: Helper text with generated id.
  - FormMessage: Error message with generated id; renders children if no error.
- Defaults
  - None; relies on react-hook-form context.
- Accessibility
  - Injects aria-describedby, aria-invalid, and htmlFor for labels.
- Styling
  - Uses cn(...) for class merging.
- Example paths
  - [Form composition](file://src/components/ui/form.tsx#L19-L167)

**Section sources**
- [form.tsx](file://src/components/ui/form.tsx#L19-L167)

### Dialog (Dialog/DialogTrigger/DialogPortal/DialogOverlay/DialogContent/DialogHeader/DialogFooter/DialogTitle/DialogDescription/DialogClose)
- Purpose: Modal overlay with portal rendering and optional close button.
- Components and Props
  - Dialog: Root wrapper.
  - DialogTrigger: Trigger element.
  - DialogPortal: Portal container.
  - DialogOverlay: Backdrop with animations.
  - DialogContent: Modal content; showCloseButton toggles close button.
  - DialogHeader/DialogFooter: Structural containers.
  - DialogTitle/DialogDescription: Headings and descriptions.
  - DialogClose: Close button with icon and screen reader text.
- Defaults
  - showCloseButton: true
  - position/align for SelectContent (see Select)
- Accessibility
  - Uses Radix Dialog primitives; manages focus trapping and ARIA attributes.
- Styling
  - Tailwind classes for positioning, animation, and responsive widths.
- Example paths
  - [Dialog components](file://src/components/ui/dialog.tsx#L7-L141)

**Section sources**
- [dialog.tsx](file://src/components/ui/dialog.tsx#L7-L141)

### Card (Card/CardHeader/CardTitle/CardDescription/CardContent/CardFooter/CardAction)
- Purpose: Semantic container for grouping related content.
- Components and Props
  - Card: Container with rounded corners and shadow.
  - CardHeader: Header area with optional action column.
  - CardTitle: Title area.
  - CardDescription: Description area.
  - CardContent: Main content area.
  - CardFooter: Footer area.
  - CardAction: Optional action area aligned to the top-right.
- Defaults
  - None; layout driven by slot presence.
- Accessibility
  - No special ARIA; relies on semantic HTML.
- Styling
  - Tailwind utilities for spacing, grid, and borders.
- Example paths
  - [Card components](file://src/components/ui/card.tsx#L5-L92)

**Section sources**
- [card.tsx](file://src/components/ui/card.tsx#L5-L92)

### Select (Select/SelectTrigger/SelectContent/SelectLabel/SelectItem/SelectSeparator/SelectScrollUpButton/SelectScrollDownButton/SelectValue/SelectGroup)
- Purpose: Dropdown selection with viewport, items, and scroll controls.
- Components and Props
  - Select: Root wrapper.
  - SelectTrigger: Trigger with size variant ("sm" | "default").
  - SelectContent: Portal-wrapped content with alignment and position.
  - SelectLabel: Group label.
  - SelectItem: Item with indicator and text.
  - SelectSeparator: Divider.
  - SelectScrollUpButton/SelectScrollDownButton: Navigation buttons.
  - SelectValue: Value placeholder.
  - SelectGroup: Group container.
- Defaults
  - size: "default"
  - position: "item-aligned"
  - align: "center"
- Accessibility
  - Uses Radix Select primitives; supports keyboard navigation and ARIA attributes.
- Styling
  - Tailwind classes for sizing, alignment, and popper positioning.
- Example paths
  - [Select components](file://src/components/ui/select.tsx#L7-L188)

**Section sources**
- [select.tsx](file://src/components/ui/select.tsx#L25-L86)
- [select.tsx](file://src/components/ui/select.tsx#L101-L126)

### Table (Table/TableHeader/TableBody/TableFooter/TableRow/TableCell/TableCaption)
- Purpose: Scrollable tabular data with standardized headers, rows, and cells.
- Components and Props
  - Table: Container wrapper with horizontal scrolling.
  - TableHeader/TableBody/TableFooter: Structural sections.
  - TableRow: Row with hover and selected states.
  - TableHead: Header cell with checkbox-aware padding.
  - TableCell: Data cell with checkbox-aware padding.
  - TableCaption: Caption text.
- Defaults
  - None; responsive behavior via wrapper.
- Accessibility
  - Standard table semantics; hover/selected states indicated via data attributes.
- Styling
  - Tailwind utilities for borders, hover effects, and responsive widths.
- Example paths
  - [Table components](file://src/components/ui/table.tsx#L5-L114)

**Section sources**
- [table.tsx](file://src/components/ui/table.tsx#L5-L114)

### Tabs (Tabs/TabsList/TabsTrigger/TabsContent)
- Purpose: Tabbed interface with accessible keyboard navigation.
- Components and Props
  - Tabs: Root container.
  - TabsList: List container for triggers.
  - TabsTrigger: Individual tab trigger with active state.
  - TabsContent: Content area for each tab.
- Defaults
  - None; active tab controlled by Radix Tabs.
- Accessibility
  - Uses Radix Tabs; manages focus and ARIA attributes.
- Styling
  - Tailwind classes for layout, active states, and transitions.
- Example paths
  - [Tabs components](file://src/components/ui/tabs.tsx#L8-L66)

**Section sources**
- [tabs.tsx](file://src/components/ui/tabs.tsx#L8-L66)

### Badge
- Purpose: Lightweight indicator or tag with variants.
- Props
  - className: string
  - variant: "default" | "secondary" | "destructive" | "outline"
  - asChild: boolean
  - Additional span attributes.
- Defaults
  - variant: "default"
  - asChild: false
- Slots
  - data-slot="badge"
- Accessibility
  - Inherits span semantics; supports focus-visible ring and aria-invalid integration.
- Styling
  - Uses CVA variants; Tailwind utilities for padding, rounded-full, and transitions.
- Example paths
  - [Badge component](file://src/components/ui/badge.tsx#L28-L46)

**Section sources**
- [badge.tsx](file://src/components/ui/badge.tsx#L28-L46)

### Avatar (Avatar/AvatarImage/AvatarFallback)
- Purpose: User avatar with image and fallback.
- Components and Props
  - Avatar: Container with rounded-full and overflow-hidden.
  - AvatarImage: Image inside avatar.
  - AvatarFallback: Fallback content when image is missing.
- Defaults
  - None; renders children if present.
- Accessibility
  - No special ARIA; rely on alt text on image when applicable.
- Styling
  - Tailwind utilities for size, aspect ratio, and centering.
- Example paths
  - [Avatar components](file://src/components/ui/avatar.tsx#L6-L51)

**Section sources**
- [avatar.tsx](file://src/components/ui/avatar.tsx#L6-L51)

### Switch
- Purpose: Toggle control with accessible states.
- Props
  - className: string
  - Additional SwitchRoot attributes (checked, onCheckedChange, disabled).
- Defaults
  - None; state managed by parent.
- Slots
  - data-slot="switch", data-slot="switch-thumb"
- Accessibility
  - Uses Radix Switch; supports keyboard activation and checked state.
- Styling
  - Tailwind classes for size, transitions, and thumb translation.
- Example paths
  - [Switch component](file://src/components/ui/switch.tsx#L8-L31)

**Section sources**
- [switch.tsx](file://src/components/ui/switch.tsx#L8-L31)

### Checkbox
- Purpose: Two-state selection with visual indicator.
- Props
  - className: string
  - Additional CheckboxRoot attributes (checked, onCheckedChange, disabled).
- Defaults
  - None; state managed by parent.
- Slots
  - data-slot="checkbox", data-slot="checkbox-indicator"
- Accessibility
  - Uses Radix Checkbox; supports indeterminate state and keyboard activation.
- Styling
  - Tailwind classes for size, border, and indicator alignment.
- Example paths
  - [Checkbox component](file://src/components/ui/checkbox.tsx#L9-L32)

**Section sources**
- [checkbox.tsx](file://src/components/ui/checkbox.tsx#L9-L32)

### RadioGroup (RadioGroup/RadioGroupItem)
- Purpose: Exclusive selection among multiple options.
- Components and Props
  - RadioGroup: Container for items.
  - RadioGroupItem: Individual option with indicator.
- Defaults
  - None; state managed by parent.
- Slots
  - data-slot="radio-group", data-slot="radio-group-item", data-slot="radio-group-indicator"
- Accessibility
  - Uses Radix RadioGroup; supports keyboard navigation and ARIA attributes.
- Styling
  - Tailwind classes for size, border, and indicator positioning.
- Example paths
  - [RadioGroup components](file://src/components/ui/radio-group.tsx#L9-L45)

**Section sources**
- [radio-group.tsx](file://src/components/ui/radio-group.tsx#L9-L45)

### Slider
- Purpose: Range or single-handle slider with track and thumb(s).
- Props
  - className: string
  - defaultValue: number | number[]
  - value: number | number[]
  - min: number
  - max: number
  - Additional SliderRoot attributes (onValueChange, disabled).
- Defaults
  - defaultValue: depends on value/min/max resolution
  - min: 0
  - max: 100
- Slots
  - data-slot="slider", data-slot="slider-track", data-slot="slider-range", data-slot="slider-thumb"
- Accessibility
  - Uses Radix Slider; supports keyboard and pointer interactions.
- Styling
  - Tailwind classes for track, range, and thumb sizing/transitions.
- Example paths
  - [Slider component](file://src/components/ui/slider.tsx#L8-L63)

**Section sources**
- [slider.tsx](file://src/components/ui/slider.tsx#L8-L63)

### Textarea
- Purpose: Multiline text input with focus and invalid states.
- Props
  - className: string
  - Additional textarea attributes: onChange, value, placeholder, etc.
- Defaults
  - None; inherits browser defaults.
- Slots
  - data-slot="textarea"
- Accessibility
  - Focus-visible ring; aria-invalid integration for error states.
- Styling
  - Tailwind classes for sizing, borders, transitions, and field-sizing.
- Example paths
  - [Textarea component](file://src/components/ui/textarea.tsx#L5-L18)

**Section sources**
- [textarea.tsx](file://src/components/ui/textarea.tsx#L5-L18)

## Dependency Analysis
- Internal dependencies
  - Utilities: All components import cn(...) from "@/lib/utils".
  - Radix UI: Dialog, Select, Tabs, Avatar, Switch, Checkbox, RadioGroup, Slider depend on their respective @radix-ui/react-* packages.
  - CVA: Button and Badge use class-variance-authority for variants and sizes.
  - react-hook-form: Form components integrate with react-hook-form for validation and state.
- External dependencies
  - lucide-react icons are used for chevrons, checkmarks, X, circles, etc.
- Coupling and cohesion
  - Components are cohesive per semantic group and loosely coupled via shared utilities and Radix primitives.
  - Form components encapsulate context and slot wiring to reduce boilerplate.

```mermaid
graph LR
CN["cn(...)"] --> BTN["Button"]
CN --> INP["Input"]
CN --> DLG["Dialog Content"]
CN --> SEL["Select Trigger/Content"]
CN --> TABS["Tabs"]
CN --> CARD["Card"]
CN --> FORM["Form Provider/Context"]
RHF["react-hook-form"] --> FORM
RADIX["Radix UI Primitives"] --> DLG
RADIX --> SEL
RADIX --> TABS
RADIX --> AV["Avatar"]
RADIX --> SW["Switch"]
RADIX --> CB["Checkbox"]
RADIX --> RG["RadioGroup"]
RADIX --> SL["Slider"]
```

**Diagram sources**
- [button.tsx](file://src/components/ui/button.tsx#L5-L62)
- [input.tsx](file://src/components/ui/input.tsx#L3-L19)
- [dialog.tsx](file://src/components/ui/dialog.tsx#L31-L78)
- [select.tsx](file://src/components/ui/select.tsx#L25-L86)
- [tabs.tsx](file://src/components/ui/tabs.tsx#L8-L66)
- [card.tsx](file://src/components/ui/card.tsx#L9-L15)
- [form.tsx](file://src/components/ui/form.tsx#L19-L43)

**Section sources**
- [button.tsx](file://src/components/ui/button.tsx#L5-L62)
- [input.tsx](file://src/components/ui/input.tsx#L3-L19)
- [dialog.tsx](file://src/components/ui/dialog.tsx#L31-L78)
- [select.tsx](file://src/components/ui/select.tsx#L25-L86)
- [tabs.tsx](file://src/components/ui/tabs.tsx#L8-L66)
- [card.tsx](file://src/components/ui/card.tsx#L9-L15)
- [form.tsx](file://src/components/ui/form.tsx#L19-L43)

## Performance Considerations
- Prefer variant props over dynamic class concatenation to leverage CVA caching.
- Use asChild patterns (e.g., Button, Badge) to avoid unnecessary DOM wrappers.
- Limit heavy computations inside render; memoize derived values (as seen in Slider).
- Keep portal-based overlays (Dialog, Select) mounted conditionally to reduce re-renders.
- Use responsive utilities judiciously to avoid excessive repaints on small screens.
- Avoid inline styles; rely on Tailwind utilities and variants for consistent performance.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Dialog does not close
  - Ensure DialogClose is rendered and visible when showCloseButton is true.
  - Verify portal mounting and stacking context.
- Form label or message not associated
  - Wrap fields with FormField and pair FormLabel with FormControl.
  - Confirm useFormField is used inside the field context.
- Select item not selectable
  - Check SelectItem is within SelectContent and Select.
  - Ensure value matches the controller’s name and type.
- Slider not updating
  - Provide either value or defaultValue; ensure onValueChange is set for controlled usage.
- Input/Textarea invalid state not styled
  - Apply aria-invalid on the input element; ensure focus-visible ring classes are present.
- Checkbox/RadioGroup not reflecting state
  - Bind checked and onCheckedChange; ensure parent maintains state or uses react-hook-form.

**Section sources**
- [dialog.tsx](file://src/components/ui/dialog.tsx#L47-L79)
- [form.tsx](file://src/components/ui/form.tsx#L45-L66)
- [select.tsx](file://src/components/ui/select.tsx#L101-L126)
- [slider.tsx](file://src/components/ui/slider.tsx#L16-L24)
- [input.tsx](file://src/components/ui/input.tsx#L10-L15)
- [checkbox.tsx](file://src/components/ui/checkbox.tsx#L12-L29)
- [radio-group.tsx](file://src/components/ui/radio-group.tsx#L22-L42)

## Conclusion
The Kimi Agent UI library offers a consistent, accessible, and composable set of components. By leveraging CVA for variants, Radix primitives for accessibility, and react-hook-form for forms, developers can build reliable interfaces quickly. Follow the composition patterns and accessibility guidelines outlined here to ensure robust, maintainable UIs.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Component Composition Patterns
- Buttons with icons
  - Place an icon inside Button; use size variants to adjust spacing.
  - Reference: [Button](file://src/components/ui/button.tsx#L39-L62)
- Form groups
  - Wrap inputs with FormItem; pair FormLabel with FormControl; optionally show FormDescription and FormMessage.
  - Reference: [Form](file://src/components/ui/form.tsx#L76-L156)
- Dialog modals
  - Use Dialog, DialogTrigger, DialogPortal, DialogOverlay, DialogContent; optionally add DialogHeader/DialogFooter with DialogTitle/DialogDescription.
  - Reference: [Dialog](file://src/components/ui/dialog.tsx#L7-L141)
- Select dropdowns
  - Use Select with SelectTrigger and SelectContent; populate with SelectItem and SelectLabel; add SelectSeparator for groups.
  - Reference: [Select](file://src/components/ui/select.tsx#L7-L188)
- Tables
  - Wrap Table in a scrollable container; use TableHeader/TableBody/TableFooter; fill with TableRow and TableCell.
  - Reference: [Table](file://src/components/ui/table.tsx#L5-L114)
- Tabs
  - Use Tabs with TabsList and TabsTrigger; pair with TabsContent for each tab.
  - Reference: [Tabs](file://src/components/ui/tabs.tsx#L8-L66)
- Cards
  - Use Card with CardHeader/CardTitle/CardDescription/CardContent/CardFooter; optionally add CardAction.
  - Reference: [Card](file://src/components/ui/card.tsx#L5-L92)
- Inputs and text areas
  - Use Input or Textarea; apply aria-invalid for validation feedback.
  - Reference: [Input](file://src/components/ui/input.tsx#L5-L19), [Textarea](file://src/components/ui/textarea.tsx#L5-L18)
- Interactive controls
  - Use Switch, Checkbox, RadioGroup, and Slider with proper state management.
  - Reference: [Switch](file://src/components/ui/switch.tsx#L8-L31), [Checkbox](file://src/components/ui/checkbox.tsx#L9-L32), [RadioGroup](file://src/components/ui/radio-group.tsx#L9-L45), [Slider](file://src/components/ui/slider.tsx#L8-L63)
- Badges and avatars
  - Use Badge for indicators; Avatar for user images with fallbacks.
  - Reference: [Badge](file://src/components/ui/badge.tsx#L28-L46), [Avatar](file://src/components/ui/avatar.tsx#L6-L51)

### Accessibility Checklist
- Ensure all interactive elements expose accessible names and roles.
- Use aria-invalid and aria-describedby for form controls.
- Manage focus order and trap focus in overlays when appropriate.
- Provide visible focus rings and keyboard navigation support.
- Use semantic HTML and data-slot attributes for testing and styling hooks.

[No sources needed since this section provides general guidance]