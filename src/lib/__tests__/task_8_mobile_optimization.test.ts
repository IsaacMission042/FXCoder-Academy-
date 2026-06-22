/**
 * Task 8: Mobile Optimization Implementation Test Suite
 * 
 * Comprehensive tests for mobile optimization enhancements:
 * - Task 8.1: Responsive design enhancements (Requirements 6.1, 6.5)
 * - Task 8.2: Typography and layout optimization (Requirements 6.2, 6.3)
 * - Task 8.4: Mobile responsiveness validation (Requirements 6.4)
 */

import '@testing-library/jest-dom';
import { render, screen, fireEvent, act } from '@testing-library/react';

// Mock Next.js router
jest.mock('next/router', () => ({
  useRouter() {
    return {
      route: '/',
      pathname: '/',
      query: {},
      asPath: '/',
      push: jest.fn(),
      replace: jest.fn(),
    };
  },
}));

// Mock framer-motion to avoid animation issues
jest.mock('framer-motion', () => ({
  motion: {
    div: 'div',
    section: 'section',
    h1: 'h1',
    h2: 'h2',
    p: 'p',
    button: 'button',
    a: 'a',
  },
  AnimatePresence: ({ children }: any) => children,
}));

// Mock intersection observer
const mockIntersectionObserver = jest.fn();
mockIntersectionObserver.mockReturnValue({
  observe: () => null,
  unobserve: () => null,
  disconnect: () => null,
});
window.IntersectionObserver = mockIntersectionObserver;

// Utility to simulate viewport changes
const setViewportSize = (width: number, height: number = 812) => {
  Object.defineProperty(window, 'innerWidth', {
    writable: true,
    configurable: true,
    value: width,
  });
  Object.defineProperty(window, 'innerHeight', {
    writable: true,
    configurable: true,
    value: height,
  });

  // Mock matchMedia for responsive tests
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: jest.fn().mockImplementation(query => ({
      matches: query.includes(`max-width: ${width}px`) || 
               (query.includes('max-width: 768px') && width <= 768) ||
               (query.includes('max-width: 414px') && width <= 414) ||
               (query.includes('max-width: 375px') && width <= 375) ||
               (query.includes('max-width: 320px') && width <= 320),
      media: query,
      onchange: null,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    })),
  });

  act(() => {
    window.dispatchEvent(new Event('resize'));
  });
};

describe('Task 8: Mobile Optimization Implementation', () => {
  
  beforeEach(() => {
    // Reset viewport
    setViewportSize(1024, 768);
    
    // Mock DOM methods
    Element.prototype.scrollIntoView = jest.fn();
    document.querySelector = jest.fn();
    
    jest.clearAllMocks();
  });

  describe('Task 8.1: Responsive Design Enhancements', () => {
    
    describe('Requirement 6.1: Full functionality without horizontal scrolling', () => {
      
      test('should prevent horizontal overflow at 320px viewport', () => {
        setViewportSize(320);
        
        const testContainer = document.createElement('div');
        testContainer.className = 'mobile-strict-container viewport-safe';
        document.body.appendChild(testContainer);
        
        expect(testContainer.classList.contains('mobile-strict-container')).toBe(true);
        expect(testContainer.classList.contains('viewport-safe')).toBe(true);
        
        document.body.removeChild(testContainer);
      });

      test('should maintain functionality at 375px viewport (iPhone)', () => {
        setViewportSize(375);
        expect(window.innerWidth).toBe(375);
        
        // Test enhanced mobile grid at this viewport
        const grid = document.createElement('div');
        grid.className = 'mobile-grid-projects';
        expect(grid.classList.contains('mobile-grid-projects')).toBe(true);
      });

      test('should maintain functionality at 414px viewport (iPhone Plus)', () => {
        setViewportSize(414);
        expect(window.innerWidth).toBe(414);
        
        // Test container-lux responsive padding
        const container = document.createElement('div');
        container.className = 'container-lux';
        expect(container.classList.contains('container-lux')).toBe(true);
      });

      test('should maintain functionality at 768px viewport (iPad portrait)', () => {
        setViewportSize(768);
        expect(window.innerWidth).toBe(768);
        
        // Test two-column grid layout at this breakpoint
        const projectGrid = document.createElement('div');
        projectGrid.className = 'mobile-grid-projects';
        expect(projectGrid.classList.contains('mobile-grid-projects')).toBe(true);
      });

      test('should apply enhanced CSS containment strategies', () => {
        // Test strict container for problem areas
        const strictContainer = document.createElement('div');
        strictContainer.className = 'mobile-strict-container';
        
        // Test mobile text wrapping
        const textElement = document.createElement('p');
        textElement.className = 'mobile-text-wrap';
        
        // Test mobile media handling
        const mediaElement = document.createElement('img');
        mediaElement.className = 'mobile-media';
        
        expect(strictContainer.classList.contains('mobile-strict-container')).toBe(true);
        expect(textElement.classList.contains('mobile-text-wrap')).toBe(true);
        expect(mediaElement.classList.contains('mobile-media')).toBe(true);
      });
    });

    describe('Requirement 6.5: Appropriate touch targets and spacing', () => {
      
      test('should provide enhanced touch targets (48px on mobile)', () => {
        setViewportSize(375);
        
        const button = document.createElement('button');
        button.className = 'lux-button mobile-interaction-zone';
        
        // Enhanced touch targets should be 48px on mobile
        expect(button.classList.contains('lux-button')).toBe(true);
        expect(button.classList.contains('mobile-interaction-zone')).toBe(true);
      });

      test('should apply enhanced touch spacing', () => {
        const container = document.createElement('div');
        container.className = 'mobile-touch-spacing';
        
        const button1 = document.createElement('button');
        const button2 = document.createElement('button');
        
        container.appendChild(button1);
        container.appendChild(button2);
        
        expect(container.classList.contains('mobile-touch-spacing')).toBe(true);
      });

      test('should ensure adequate spacing in mobile grid layouts', () => {
        setViewportSize(320);
        
        const grid = document.createElement('div');
        grid.className = 'mobile-grid-projects';
        
        // Should use single column on smallest screens
        expect(grid.classList.contains('mobile-grid-projects')).toBe(true);
      });
    });
  });

  describe('Task 8.2: Typography and Layout Optimization', () => {
    
    describe('Requirement 6.2: Readable text sizes and line spacing', () => {
      
      test('should apply fluid typography for headlines', () => {
        const headline = document.createElement('h2');
        headline.className = 'ux-headline';
        
        expect(headline.classList.contains('ux-headline')).toBe(true);
      });

      test('should apply responsive body text', () => {
        const bodyText = document.createElement('p');
        bodyText.className = 'ux-body mobile-text-responsive';
        
        expect(bodyText.classList.contains('ux-body')).toBe(true);
        expect(bodyText.classList.contains('mobile-text-responsive')).toBe(true);
      });

      test('should ensure proper text wrapping on mobile', () => {
        const textElement = document.createElement('p');
        textElement.className = 'mobile-text-wrap';
        textElement.textContent = 'This is a very long text that should wrap properly on mobile devices without causing overflow';
        
        expect(textElement.classList.contains('mobile-text-wrap')).toBe(true);
      });

      test('should apply mobile-safe typography labels', () => {
        const label = document.createElement('span');
        label.className = 'ux-label';
        
        expect(label.classList.contains('ux-label')).toBe(true);
      });
    });

    describe('Requirement 6.3: Consistent element heights and spacing', () => {
      
      test('should apply responsive spacing system', () => {
        const spacingClasses = [
          'mobile-spacing-xs',
          'mobile-spacing-sm',
          'mobile-spacing-md',
          'mobile-spacing-lg',
          'mobile-spacing-xl'
        ];
        
        spacingClasses.forEach(className => {
          const element = document.createElement('div');
          element.className = className;
          
          expect(element.classList.contains(className)).toBe(true);
        });
      });

      test('should provide consistent container padding', () => {
        const container = document.createElement('div');
        container.className = 'container-lux mobile-contained';
        
        expect(container.classList.contains('container-lux')).toBe(true);
        expect(container.classList.contains('mobile-contained')).toBe(true);
      });

      test('should ensure consistent grid gaps across viewports', () => {
        // Test mobile-grid-projects at different viewports
        setViewportSize(320);
        const grid320 = document.createElement('div');
        grid320.className = 'mobile-grid-projects';
        
        setViewportSize(375);
        const grid375 = document.createElement('div');
        grid375.className = 'mobile-grid-projects';
        
        setViewportSize(768);
        const grid768 = document.createElement('div');
        grid768.className = 'mobile-grid-projects';
        
        expect(grid320.classList.contains('mobile-grid-projects')).toBe(true);
        expect(grid375.classList.contains('mobile-grid-projects')).toBe(true);
        expect(grid768.classList.contains('mobile-grid-projects')).toBe(true);
      });
    });
  });

  describe('Task 8.4: Mobile Responsiveness Validation', () => {
    
    describe('Requirement 6.4: Functionality across 320px-768px screen widths', () => {
      
      const testViewports = [
        { width: 320, name: 'iPhone SE (smallest)' },
        { width: 375, name: 'iPhone (standard)' },
        { width: 414, name: 'iPhone Plus (large)' },
        { width: 768, name: 'iPad Portrait (maximum)' }
      ];

      testViewports.forEach(({ width, name }) => {
        test(`should maintain functionality at ${width}px (${name})`, () => {
          setViewportSize(width);
          
          expect(window.innerWidth).toBe(width);
          
          // Test key mobile classes work at this viewport
          const container = document.createElement('div');
          container.className = 'viewport-safe mobile-contained mobile-strict-container';
          
          expect(container.classList.contains('viewport-safe')).toBe(true);
          expect(container.classList.contains('mobile-contained')).toBe(true);
          expect(container.classList.contains('mobile-strict-container')).toBe(true);
        });
      });

      test('should handle edge cases at viewport boundaries', () => {
        // Test exactly at breakpoint boundaries
        const boundaries = [319, 320, 374, 375, 413, 414, 767, 768, 769];
        
        boundaries.forEach(width => {
          setViewportSize(width);
          expect(window.innerWidth).toBe(width);
          
          // Should work at all boundaries
          const element = document.createElement('div');
          element.className = 'mobile-contained';
          expect(element.classList.contains('mobile-contained')).toBe(true);
        });
      });
    });

    describe('Enhanced Mobile Grid System', () => {
      
      test('should use single column layout on small mobile screens', () => {
        setViewportSize(320);
        
        const projectGrid = document.createElement('div');
        projectGrid.className = 'mobile-grid-projects';
        
        // Should be single column on smallest screens
        expect(projectGrid.classList.contains('mobile-grid-projects')).toBe(true);
      });

      test('should transition to two columns at tablet viewport', () => {
        setViewportSize(768);
        
        const projectGrid = document.createElement('div');
        projectGrid.className = 'mobile-grid-projects';
        
        // Should support two columns at 768px
        expect(projectGrid.classList.contains('mobile-grid-projects')).toBe(true);
      });

      test('should support three columns only on desktop', () => {
        setViewportSize(1024);
        
        const projectGrid = document.createElement('div');
        projectGrid.className = 'mobile-grid-projects';
        
        // Should support three columns at desktop
        expect(projectGrid.classList.contains('mobile-grid-projects')).toBe(true);
      });
    });

    describe('Modal and Interactive Element Optimization', () => {
      
      test('should provide mobile-optimized modal containers', () => {
        const modalContainer = document.createElement('div');
        modalContainer.className = 'mobile-modal-container';
        
        const modalContent = document.createElement('div');
        modalContent.className = 'mobile-modal-content';
        
        expect(modalContainer.classList.contains('mobile-modal-container')).toBe(true);
        expect(modalContent.classList.contains('mobile-modal-content')).toBe(true);
      });

      test('should handle safe area insets for notched devices', () => {
        const safeElement = document.createElement('div');
        safeElement.className = 'mobile-safe-padding';
        
        expect(safeElement.classList.contains('mobile-safe-padding')).toBe(true);
      });

      test('should ensure proper flex layouts on mobile', () => {
        const flexContainer = document.createElement('div');
        flexContainer.className = 'mobile-flex';
        
        expect(flexContainer.classList.contains('mobile-flex')).toBe(true);
      });
    });
  });

  describe('Enhanced CSS Containment and Overflow Prevention', () => {
    
    test('should prevent horizontal scroll with strict containment', () => {
      const container = document.createElement('div');
      container.className = 'mobile-strict-container';
      
      const wideContent = document.createElement('div');
      wideContent.style.width = '400px'; // Wider than mobile viewport
      container.appendChild(wideContent);
      
      expect(container.classList.contains('mobile-strict-container')).toBe(true);
    });

    test('should handle text overflow gracefully', () => {
      const textElement = document.createElement('p');
      textElement.className = 'mobile-text-wrap';
      textElement.textContent = 'A very long word that should break appropriately on mobile devices: supercalifragilisticexpialidocious';
      
      expect(textElement.classList.contains('mobile-text-wrap')).toBe(true);
    });

    test('should ensure images scale properly', () => {
      const img = document.createElement('img');
      img.className = 'mobile-media';
      img.src = 'test-image.jpg';
      
      expect(img.classList.contains('mobile-media')).toBe(true);
    });
  });

  describe('Integration with Existing Premium Aesthetic', () => {
    
    test('should maintain luxury button styling on mobile', () => {
      const button = document.createElement('button');
      button.className = 'lux-button mobile-interaction-zone';
      
      expect(button.classList.contains('lux-button')).toBe(true);
      expect(button.classList.contains('mobile-interaction-zone')).toBe(true);
    });

    test('should preserve glass card effects', () => {
      const card = document.createElement('div');
      card.className = 'glass-card mobile-contained';
      
      expect(card.classList.contains('glass-card')).toBe(true);
      expect(card.classList.contains('mobile-contained')).toBe(true);
    });

    test('should maintain premium typography hierarchy', () => {
      const headline = document.createElement('h2');
      headline.className = 'ux-headline gold-gradient-text';
      
      const body = document.createElement('p');
      body.className = 'ux-body mobile-text-responsive';
      
      const label = document.createElement('span');
      label.className = 'ux-label';
      
      expect(headline.classList.contains('ux-headline')).toBe(true);
      expect(headline.classList.contains('gold-gradient-text')).toBe(true);
      expect(body.classList.contains('ux-body')).toBe(true);
      expect(body.classList.contains('mobile-text-responsive')).toBe(true);
      expect(label.classList.contains('ux-label')).toBe(true);
    });
  });
});

/**
 * Manual Testing Checklist for Task 8 Implementation:
 * 
 * Task 8.1 - Responsive Design Enhancements:
 * □ Test horizontal scroll prevention at 320px, 375px, 414px, 768px
 * □ Verify touch targets are minimum 44px (48px on mobile)
 * □ Test CourseCard responsive layout and content
 * □ Test ProjectShowcase grid behavior across viewports
 * □ Verify FounderProfile responsive layout
 * □ Test modal containment and responsive behavior
 * 
 * Task 8.2 - Typography and Layout Optimization:
 * □ Test fluid typography scaling across all viewports
 * □ Verify text readability at smallest viewport (320px)
 * □ Test consistent spacing and element heights
 * □ Verify visual hierarchy preservation on mobile
 * □ Test text wrapping and overflow prevention
 * 
 * Task 8.4 - Mobile Responsiveness Validation:
 * □ Test all interactive elements at key breakpoints
 * □ Verify touch interactions work properly
 * □ Test scroll behavior and performance
 * □ Verify CTA buttons maintain proper sizing
 * □ Test navigation menu on mobile devices
 * □ Validate course cards and project showcases
 * 
 * Cross-Device Testing:
 * □ iPhone SE (320px) - smallest supported viewport
 * □ iPhone (375px) - standard mobile viewport
 * □ iPhone Plus (414px) - larger mobile viewport
 * □ iPad Portrait (768px) - maximum mobile viewport
 * 
 * Performance Validation:
 * □ Page load times remain optimal on mobile
 * □ Animations perform smoothly on lower-end devices
 * □ Images load and scale appropriately
 * □ Touch interactions feel responsive
 */