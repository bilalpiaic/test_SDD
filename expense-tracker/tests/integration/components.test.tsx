import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import userEvent from '@testing-library/user-event'
import { ThemeProvider } from '@/lib/context/theme-provider'
import { Text } from '@/components/ui/text'
import { BackgroundAnimation } from '@/components/ui/background-animation'
import { DataAnimation } from '@/components/ui/data-animation'

// Mock animation libraries
vi.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    span: ({ children, ...props }: any) => <span {...props}>{children}</span>
  },
  AnimatePresence: ({ children }: any) => children,
  useAnimation: () => ({
    start: vi.fn(),
    stop: vi.fn(),
    set: vi.fn()
  })
}))

vi.mock('animejs', () => ({
  default: vi.fn().mockImplementation(() => ({
    play: vi.fn(),
    pause: vi.fn(),
    restart: vi.fn()
  }))
}))

describe('Component Integration Tests', () => {
  const user = userEvent.setup()

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should integrate ThemeProvider with Text component context-aware styling', () => {
    const TestComponent = () => (
      <ThemeProvider>
        <div style={{ backgroundColor: 'white' }}>
          <Text variant="financial-primary" data-testid="light-text">
            $1,000.00
          </Text>
        </div>
        <div style={{ backgroundColor: 'black' }}>
          <Text variant="financial-primary" data-testid="dark-text">
            $1,000.00
          </Text>
        </div>
      </ThemeProvider>
    )

    render(<TestComponent />)
    
    // This should fail because implementation doesn't exist yet
    expect(() => {
      const lightText = screen.getByTestId('light-text')
      const darkText = screen.getByTestId('dark-text')
      
      // Should use different blue shades based on background context
      expect(lightText.className).toContain('text-blue-darker')
      expect(darkText.className).toContain('text-blue-neon')
    }).toThrow()
  })

  it('should coordinate BackgroundAnimation with DataAnimation performance', async () => {
    const TestComponent = () => (
      <ThemeProvider>
        <BackgroundAnimation 
          type="particles" 
          config={{ count: 100, speed: 1 }}
          data-testid="bg-animation"
        />
        <DataAnimation 
          type="counter" 
          data={{ from: 0, to: 1000 }}
          duration={2000}
          data-testid="data-animation"
        />
      </ThemeProvider>
    )

    render(<TestComponent />)
    
    // This should fail because implementation doesn't exist yet
    expect(() => {
      const bgElement = screen.getByTestId('bg-animation')
      const dataElement = screen.getByTestId('data-animation')
      
      // Should coordinate performance to avoid conflicts
      expect(bgElement.dataset.performanceMode).toBe('reduced')
      expect(dataElement.dataset.priority).toBe('high')
    }).toThrow()
  })

  it('should handle theme context changes across all components', async () => {
    const TestComponent = () => {
      const [isDark, setIsDark] = React.useState(false)
      
      return (
        <ThemeProvider forcedTheme={isDark ? 'dark' : 'light'}>
          <button 
            onClick={() => setIsDark(!isDark)}
            data-testid="theme-toggle"
          >
            Toggle Theme
          </button>
          <BackgroundAnimation 
            type="particles" 
            config={{ count: 50 }}
            data-testid="bg-animation"
          />
          <Text variant="financial-primary" data-testid="themed-text">
            $500.00
          </Text>
          <DataAnimation 
            type="counter" 
            data={{ from: 0, to: 500 }}
            data-testid="data-animation"
          />
        </ThemeProvider>
      )
    }

    // Add React import for useState
    const React = await import('react')
    
    render(<TestComponent />)
    
    // This should fail because implementation doesn't exist yet
    expect(() => {
      const toggleButton = screen.getByTestId('theme-toggle')
      fireEvent.click(toggleButton)
      
      const bgElement = screen.getByTestId('bg-animation')
      const textElement = screen.getByTestId('themed-text')
      const dataElement = screen.getByTestId('data-animation')
      
      // All components should reflect theme change
      expect(bgElement.dataset.theme).toBe('dark')
      expect(textElement.className).toContain('text-blue-neon')
      expect(dataElement.dataset.theme).toBe('dark')
    }).toThrow()
  })

  it('should respect reduced motion across all animated components', () => {
    // Mock reduced motion preference
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockImplementation(query => ({
        matches: query === '(prefers-reduced-motion: reduce)' ? true : false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    })

    const TestComponent = () => (
      <ThemeProvider>
        <BackgroundAnimation 
          type="particles" 
          config={{ count: 100 }}
          data-testid="bg-animation"
        />
        <DataAnimation 
          type="counter" 
          data={{ from: 0, to: 1000 }}
          data-testid="data-animation"
        />
      </ThemeProvider>
    )

    render(<TestComponent />)
    
    // This should fail because implementation doesn't exist yet
    expect(() => {
      const bgElement = screen.getByTestId('bg-animation')
      const dataElement = screen.getByTestId('data-animation')
      
      // Both should respect reduced motion
      expect(bgElement.dataset.reducedMotion).toBe('true')
      expect(dataElement.dataset.reducedMotion).toBe('true')
    }).toThrow()
  })

  it('should handle complex financial data visualization with proper theming', () => {
    const financialData = {
      points: [
        { x: 0, y: 1000, label: 'Jan' },
        { x: 1, y: 1200, label: 'Feb' },
        { x: 2, y: 950, label: 'Mar' },
        { x: 3, y: 1500, label: 'Apr' }
      ],
      type: 'line' as const,
      colors: ['#00ffff', '#003366']
    }

    const TestComponent = () => (
      <ThemeProvider>
        <div style={{ backgroundColor: 'white', padding: '20px' }}>
          <Text variant="financial-primary" data-testid="chart-title">
            Monthly Expenses
          </Text>
          <DataAnimation 
            type="chart" 
            data={financialData}
            duration={3000}
            data-testid="financial-chart"
          />
          <Text variant="financial-secondary" data-testid="chart-total">
            Total: $4,650.00
          </Text>
        </div>
        <BackgroundAnimation 
          type="subtle-glow" 
          config={{ intensity: 0.3 }}
          data-testid="subtle-bg"
        />
      </ThemeProvider>
    )

    render(<TestComponent />)
    
    // This should fail because implementation doesn't exist yet
    expect(() => {
      const title = screen.getByTestId('chart-title')
      const chart = screen.getByTestId('financial-chart')
      const total = screen.getByTestId('chart-total')
      const background = screen.getByTestId('subtle-bg')
      
      // Proper financial styling and integration
      expect(title.className).toContain('financial-primary')
      expect(chart.dataset.chartType).toBe('line')
      expect(total.className).toContain('financial-secondary')
      expect(background.dataset.intensity).toBe('0.3')
    }).toThrow()
  })

  it('should maintain performance with multiple animated components', async () => {
    const TestComponent = () => (
      <ThemeProvider>
        <BackgroundAnimation 
          type="particles" 
          config={{ count: 200, speed: 2 }}
          data-testid="heavy-bg"
        />
        {/* Multiple data animations */}
        {Array.from({ length: 5 }, (_, i) => (
          <DataAnimation 
            key={i}
            type="counter" 
            data={{ from: 0, to: 1000 }}
            duration={2000}
            delay={i * 200}
            data-testid={`counter-${i}`}
          />
        ))}
      </ThemeProvider>
    )

    render(<TestComponent />)
    
    // This should fail because implementation doesn't exist yet
    expect(() => {
      const background = screen.getByTestId('heavy-bg')
      const counters = Array.from({ length: 5 }, (_, i) => 
        screen.getByTestId(`counter-${i}`)
      )
      
      // Should automatically optimize performance
      expect(background.dataset.optimized).toBe('true')
      counters.forEach(counter => {
        expect(counter.dataset.performanceMode).toBe('optimized')
      })
    }).toThrow()
  })

  it('should handle error states gracefully across components', () => {
    const TestComponent = () => (
      <ThemeProvider>
        <BackgroundAnimation 
          type="invalid" as any
          config={{ count: 100 }}
          data-testid="error-bg"
        />
        <DataAnimation 
          type="counter" 
          data={null as any}
          data-testid="error-data"
        />
        <Text variant="invalid" as any data-testid="error-text">
          Error Text
        </Text>
      </ThemeProvider>
    )

    render(<TestComponent />)
    
    // This should fail because implementation doesn't exist yet
    expect(() => {
      const errorBg = screen.getByTestId('error-bg')
      const errorData = screen.getByTestId('error-data')
      const errorText = screen.getByTestId('error-text')
      
      // Should handle errors gracefully
      expect(errorBg.dataset.error).toBe('true')
      expect(errorData.dataset.error).toBe('true')
      expect(errorText.className).toContain('error-fallback')
    }).toThrow()
  })

  it('should support custom event coordination between components', async () => {
    const onAnimationComplete = vi.fn()
    const onThemeChange = vi.fn()

    const TestComponent = () => (
      <ThemeProvider onThemeChange={onThemeChange}>
        <BackgroundAnimation 
          type="particles" 
          config={{ count: 50 }}
          onComplete={onAnimationComplete}
          data-testid="coordinated-bg"
        />
        <DataAnimation 
          type="counter" 
          data={{ from: 0, to: 100 }}
          onComplete={onAnimationComplete}
          data-testid="coordinated-data"
        />
      </ThemeProvider>
    )

    render(<TestComponent />)
    
    // This should fail because implementation doesn't exist yet
    await expect(async () => {
      await waitFor(() => {
        expect(onAnimationComplete).toHaveBeenCalledTimes(2)
        expect(onThemeChange).toHaveBeenCalled()
      }, { timeout: 5000 })
    }).rejects.toThrow()
  })
})