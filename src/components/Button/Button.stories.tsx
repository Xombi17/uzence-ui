import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from './Button'

// ============================================
// STORYBOOK CONFIGURATION
// ============================================

/**
 * Button Component Stories
 * 
 * This file demonstrates all the variations and use cases
 * for the Button component in Storybook.
 */
const meta: Meta<typeof Button> = {
    title: 'Components/Button',
    component: Button,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: `
A versatile Button component with multiple variants, sizes, and states.
Built with accessibility in mind and styled with Tailwind CSS.

## Features
- **4 Variants**: Primary, Secondary, Outline, Ghost
- **3 Sizes**: Small, Medium, Large
- **States**: Loading, Disabled
- **Icons**: Support for left and right icons
        `,
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        variant: {
            control: 'select',
            options: ['primary', 'secondary', 'outline', 'ghost'],
            description: 'Visual style of the button',
        },
        size: {
            control: 'select',
            options: ['sm', 'md', 'lg'],
            description: 'Size of the button',
        },
        disabled: {
            control: 'boolean',
            description: 'Whether the button is disabled',
        },
        loading: {
            control: 'boolean',
            description: 'Whether the button shows loading state',
        },
        children: {
            control: 'text',
            description: 'Button content/label',
        },
    },
}

export default meta
type Story = StoryObj<typeof Button>

// ============================================
// BASIC STORIES
// ============================================

/** Default button with primary variant */
export const Default: Story = {
    args: {
        children: 'Button',
        variant: 'primary',
        size: 'md',
    },
}

// ============================================
// VARIANT STORIES
// ============================================

/** Primary variant - used for main actions */
export const Primary: Story = {
    args: {
        children: 'Primary Button',
        variant: 'primary',
    },
}

/** Secondary variant - used for secondary actions */
export const Secondary: Story = {
    args: {
        children: 'Secondary Button',
        variant: 'secondary',
    },
}

/** Outline variant - used for less prominent actions */
export const Outline: Story = {
    args: {
        children: 'Outline Button',
        variant: 'outline',
    },
}

/** Ghost variant - used for subtle actions */
export const Ghost: Story = {
    args: {
        children: 'Ghost Button',
        variant: 'ghost',
    },
}

// ============================================
// SIZE STORIES
// ============================================

/** Small size button */
export const Small: Story = {
    args: {
        children: 'Small Button',
        size: 'sm',
    },
}

/** Medium size button (default) */
export const Medium: Story = {
    args: {
        children: 'Medium Button',
        size: 'md',
    },
}

/** Large size button */
export const Large: Story = {
    args: {
        children: 'Large Button',
        size: 'lg',
    },
}

// ============================================
// STATE STORIES
// ============================================

/** Disabled button state */
export const Disabled: Story = {
    args: {
        children: 'Disabled Button',
        disabled: true,
    },
}

/** Loading button state with spinner */
export const Loading: Story = {
    args: {
        children: 'Loading...',
        loading: true,
    },
}

// ============================================
// ICON STORIES
// ============================================

// Simple arrow icons for demonstration
const ArrowRightIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
)

const PlusIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 5v14M5 12h14" />
    </svg>
)

/** Button with icon on the left */
export const WithLeftIcon: Story = {
    args: {
        children: 'Add Item',
        leftIcon: <PlusIcon />,
    },
}

/** Button with icon on the right */
export const WithRightIcon: Story = {
    args: {
        children: 'Next Step',
        rightIcon: <ArrowRightIcon />,
    },
}

/** Button with icons on both sides */
export const WithBothIcons: Story = {
    args: {
        children: 'Continue',
        leftIcon: <PlusIcon />,
        rightIcon: <ArrowRightIcon />,
    },
}

// ============================================
// ALL VARIANTS SHOWCASE
// ============================================

/** Showcase of all button variants */
export const AllVariants: Story = {
    render: () => (
        <div className="flex flex-wrap gap-4">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
        </div>
    ),
}

/** Showcase of all button sizes */
export const AllSizes: Story = {
    render: () => (
        <div className="flex items-center gap-4">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
        </div>
    ),
}

/** Showcase of all button states */
export const AllStates: Story = {
    render: () => (
        <div className="flex flex-wrap gap-4">
            <Button>Normal</Button>
            <Button disabled>Disabled</Button>
            <Button loading>Loading</Button>
        </div>
    ),
}
