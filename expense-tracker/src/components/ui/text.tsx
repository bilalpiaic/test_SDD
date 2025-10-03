'use client';

import React, { forwardRef, useEffect, useRef, useState } from 'react';
import { useTheme } from './theme-provider';
import { detectBackgroundContext, getContextualColor } from '@/lib/styles/colors';
import { cn } from '@/lib/utils';

// Text variant definitions
type TextVariant = 
  | 'body'
  | 'heading'
  | 'financial-primary'
  | 'financial-secondary' 
  | 'expense-amount'
  | 'caption';

// Component props
interface TextProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  variant?: TextVariant;
  contextualColor?: boolean;
  as?: keyof JSX.IntrinsicElements;
  className?: string;
  'data-testid'?: string;
}

// Variant style mappings
const variantStyles: Record<TextVariant, string> = {
  body: 'text-base font-normal leading-relaxed',
  heading: 'text-2xl font-bold leading-tight',
  'financial-primary': 'text-2xl font-bold leading-none tracking-tight',
  'financial-secondary': 'text-lg font-semibold leading-tight',
  'expense-amount': 'text-base font-medium leading-tight font-mono',
  caption: 'text-sm font-normal leading-normal opacity-80'
};

// Contextual color classes
const contextualColorClasses = {
  light: 'text-blue-darker', // For white backgrounds
  dark: 'text-blue-neon',    // For black backgrounds
};

const prominentColorClasses = {
  light: 'text-blue-prominent-light',
  dark: 'text-blue-prominent-dark'
};

export const Text = forwardRef<HTMLElement, TextProps>((
  {
    children,
    variant = 'body',
    contextualColor = false,
    as: Component = 'span',
    className,
    'data-testid': testId,
    ...props
  },
  ref
) => {
  const { theme, accessibility } = useTheme();
  const elementRef = useRef<HTMLElement>(null);
  const [backgroundContext, setBackgroundContext] = useState<'light' | 'dark'>('light');
  const [isProminent, setIsProminent] = useState(false);

  // Determine if this is a prominent financial variant
  useEffect(() => {
    const prominent = variant === 'financial-primary' || 
                    variant === 'financial-secondary' || 
                    variant === 'expense-amount';
    setIsProminent(prominent);
  }, [variant]);

  // Detect background context for contextual coloring
  useEffect(() => {
    if (!contextualColor) return;

    const element = elementRef.current;
    if (!element) return;

    const updateContext = () => {
      const context = detectBackgroundContext(element);
      setBackgroundContext(context);
    };

    // Initial detection
    updateContext();

    // Set up ResizeObserver to detect layout changes
    const resizeObserver = new ResizeObserver(updateContext);
    resizeObserver.observe(element);

    // Set up MutationObserver to detect DOM changes that might affect background
    const mutationObserver = new MutationObserver(updateContext);
    mutationObserver.observe(document.body, {
      attributes: true,
      childList: true,
      subtree: true,
      attributeFilter: ['style', 'class']
    });

    return () => {
      resizeObserver.disconnect();
      mutationObserver.disconnect();
    };
  }, [contextualColor]);

  // Build CSS classes
  const getTextClasses = (): string => {
    const baseClasses = variantStyles[variant];
    const colorClasses = getColorClasses();
    const accessibilityClasses = getAccessibilityClasses();
    
    return cn(
      baseClasses,
      colorClasses,
      accessibilityClasses,
      className
    );
  };

  const getColorClasses = (): string => {
    if (!contextualColor) return '';

    // Use prominent colors for financial variants
    if (isProminent) {
      return prominentColorClasses[backgroundContext];
    }

    return contextualColorClasses[backgroundContext];
  };

  const getAccessibilityClasses = (): string => {
    const classes: string[] = [];

    // High contrast mode adjustments
    if (accessibility.highContrast) {
      classes.push('contrast-more:text-black dark:contrast-more:text-white');
    }

    // Font size adjustments
    switch (accessibility.fontSize) {
      case 'small':
        classes.push('text-sm');
        break;
      case 'large':
        classes.push('text-lg');
        break;
      case 'xl':
        classes.push('text-xl');
        break;
      default:
        break; // Use default size
    }

    // Ensure sufficient contrast
    if (contextualColor) {
      classes.push('contrast-125');
    }

    return classes.join(' ');
  };

  // Combine refs
  const combinedRef = (node: HTMLElement | null) => {
    elementRef.current = node;
    if (typeof ref === 'function') {
      ref(node);
    } else if (ref) {
      ref.current = node;
    }
  };

  // Dynamic inline styles for precise color control
  const getInlineStyles = (): React.CSSProperties => {
    if (!contextualColor) return {};

    const colorDefinition = getContextualColor(
      backgroundContext,
      isProminent ? 'prominent' : 'normal'
    );

    return {
      color: colorDefinition.hex,
      '--text-color-rgb': `${colorDefinition.rgb.r}, ${colorDefinition.rgb.g}, ${colorDefinition.rgb.b}`
    } as React.CSSProperties;
  };

  return React.createElement(
    Component,
    {
      ref: combinedRef,
      className: getTextClasses(),
      style: getInlineStyles(),
      'data-testid': testId,
      'data-variant': variant,
      'data-contextual-color': contextualColor,
      'data-background-context': contextualColor ? backgroundContext : undefined,
      'data-prominent': isProminent,
      // Accessibility attributes
      'aria-label': typeof children === 'string' && isProminent ? `Amount: ${children}` : undefined,
      role: isProminent ? 'text' : undefined,
      ...props
    },
    children
  );
});

Text.displayName = 'Text';

// Export types
export type { TextProps, TextVariant };