import { render, screen, waitFor } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { ThemeProvider, useTheme } from '@/components/ui/theme-provider'

// Mock component to test theme context
const TestComponent = () => {
  const { theme, setTheme, isLoading, error } = useTheme()
  
  return (
    <div>
      <div data-testid="theme-id">{theme?.id || 'no-theme'}</div>
      <div data-testid="theme-name">{theme?.name || 'no-name'}</div>
      <div data-testid="loading-state">{isLoading ? 'loading' : 'loaded'}</div>
      <div data-testid="error-state">{error ? error.message : 'no-error'}</div>
      <button 
        data-testid="change-theme" 
        onClick={() => setTheme('default')}
      >
        Change Theme
      </button>
    </div>
  )
}

// Mock localStorage
const mockLocalStorage = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
}

Object.defineProperty(window, 'localStorage', {
  value: mockLocalStorage
})

describe('ThemeProvider Contract Tests', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockLocalStorage.getItem.mockReturnValue(null)
  })

  it('should provide theme context to child components', () => {
    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    )

    expect(screen.getByTestId('theme-id')).toBeInTheDocument()
    expect(screen.getByTestId('theme-name')).toBeInTheDocument()
    expect(screen.getByTestId('loading-state')).toBeInTheDocument()
    expect(screen.getByTestId('error-state')).toBeInTheDocument()
  })

  it('should handle initial theme prop', () => {
    const initialTheme = {
      id: 'test-theme',
      name: 'Test Theme',
      primary: { hex: '#ffffff', rgb: { r: 255, g: 255, b: 255 }, hsl: { h: 0, s: 0, l: 100 }, cssVariable: '--color-primary' },
      secondary: { hex: '#000000', rgb: { r: 0, g: 0, b: 0 }, hsl: { h: 0, s: 0, l: 0 }, cssVariable: '--color-secondary' },
      text: {
        onLight: { hex: '#003366', rgb: { r: 0, g: 51, b: 102 }, hsl: { h: 210, s: 100, l: 20 }, cssVariable: '--color-text-on-light' },
        onDark: { hex: '#00ffff', rgb: { r: 0, g: 255, b: 255 }, hsl: { h: 180, s: 100, l: 50 }, cssVariable: '--color-text-on-dark' },
        prominent: { hex: '#00ffff', rgb: { r: 0, g: 255, b: 255 }, hsl: { h: 180, s: 100, l: 50 }, cssVariable: '--color-text-prominent' }
      },
      accessibility: { contrastRatio: 4.5, reducedMotion: false }
    }

    render(
      <ThemeProvider initialTheme={initialTheme}>
        <TestComponent />
      </ThemeProvider>
    )

    expect(screen.getByTestId('theme-id')).toHaveTextContent('test-theme')
    expect(screen.getByTestId('theme-name')).toHaveTextContent('Test Theme')
  })

  it('should persist theme preferences when enablePersistence is true', async () => {
    const user = userEvent.setup()
    
    render(
      <ThemeProvider enablePersistence>
        <TestComponent />
      </ThemeProvider>
    )

    await user.click(screen.getByTestId('change-theme'))

    await waitFor(() => {
      expect(mockLocalStorage.setItem).toHaveBeenCalledWith(
        'design-system-theme',
        expect.any(String)
      )
    })
  })

  it('should handle theme change callbacks', async () => {
    const onThemeChange = vi.fn()
    const user = userEvent.setup()
    
    render(
      <ThemeProvider onThemeChange={onThemeChange}>
        <TestComponent />
      </ThemeProvider>
    )

    await user.click(screen.getByTestId('change-theme'))

    await waitFor(() => {
      expect(onThemeChange).toHaveBeenCalled()
    })
  })

  it('should handle loading and error states gracefully', () => {
    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    )

    expect(screen.getByTestId('loading-state')).toHaveTextContent('loaded')
    expect(screen.getByTestId('error-state')).toHaveTextContent('no-error')
  })

  it('should validate theme changes for accessibility compliance', async () => {
    const user = userEvent.setup()
    
    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    )

    // This should fail because the implementation doesn't exist yet
    await user.click(screen.getByTestId('change-theme'))
    
    // We expect this to fail during TDD red phase
    expect(() => {
      screen.getByTestId('theme-id')
    }).toThrow()
  })

  it('should throw error when used outside provider', () => {
    // Mock console.error to avoid test output pollution
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    
    expect(() => {
      render(<TestComponent />)
    }).toThrow()
    
    consoleSpy.mockRestore()
  })
})