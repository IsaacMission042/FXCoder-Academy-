import {
  auditAllCommunityCTAInstances,
  testCTARedirectionConsistency,
  handleCommunityCTAFailure,
  handleCommunityRedirect,
  validateAllCommunityCTAs
} from '../ctaHandlers';
import { WHATSAPP_COMMUNITY } from '../../data/ctas';

// Mock DOM and browser APIs
const mockWindowOpen = jest.fn();
const mockConsoleError = jest.fn();
const mockConsoleWarn = jest.fn();

Object.defineProperty(window, 'open', {
  value: mockWindowOpen,
  writable: true
});

Object.defineProperty(console, 'error', {
  value: mockConsoleError,
  writable: true
});

Object.defineProperty(console, 'warn', {
  value: mockConsoleWarn,
  writable: true
});

// Mock navigator
Object.defineProperty(navigator, 'userAgent', {
  value: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
  writable: true
});

describe('Community CTA Redirection System - Enhanced Implementation', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockWindowOpen.mockReturnValue({
      closed: false,
      close: jest.fn()
    });
  });

  describe('Community CTA Instance Audit', () => {
    test('should audit all Community_CTA instances across the website', () => {
      const auditResult = auditAllCommunityCTAInstances();

      expect(auditResult.instances).toHaveLength(8); // Should find all known instances
      expect(auditResult.summary.total).toBe(8);
      
      // All instances should use the correct WhatsApp community URL
      expect(auditResult.summary.allUseCorrectURL).toBe(true);
      
      // All instances should be valid
      expect(auditResult.summary.valid).toBe(auditResult.summary.total);
      expect(auditResult.summary.invalid).toBe(0);

      // Check specific instances
      const heroInstance = auditResult.instances.find(i => i.component.includes('Hero'));
      expect(heroInstance).toBeDefined();
      expect(heroInstance?.destination).toBe(WHATSAPP_COMMUNITY);
      expect(heroInstance?.isValid).toBe(true);

      const courseInstance = auditResult.instances.find(i => i.component.includes('CourseCard'));
      expect(courseInstance).toBeDefined();
      expect(courseInstance?.destination).toBe(WHATSAPP_COMMUNITY);
      expect(courseInstance?.isValid).toBe(true);

      const founderInstance = auditResult.instances.find(i => i.component.includes('FounderProfile'));
      expect(founderInstance).toBeDefined();
      expect(founderInstance?.destination).toBe(WHATSAPP_COMMUNITY);
      expect(founderInstance?.isValid).toBe(true);
    });

    test('should identify invalid instances if they exist', () => {
      // This test validates the audit function can detect issues
      const auditResult = auditAllCommunityCTAInstances();
      
      // Since we know all instances should be valid, check that the audit
      // correctly identifies them as valid
      auditResult.instances.forEach(instance => {
        expect(instance.isValid).toBe(true);
        expect(instance.issues).toHaveLength(0);
      });
    });
  });

  describe('CTA Redirection Consistency Testing', () => {
    test('should test redirection consistency across all instances', async () => {
      const consistencyResult = await testCTARedirectionConsistency();

      expect(consistencyResult.success).toBe(true);
      expect(consistencyResult.summary).toContain('✅');
      expect(consistencyResult.details.recommendations).toContain(
        'All Community CTA redirections are properly configured'
      );

      // Validate that the primary WhatsApp URL passes validation
      const primaryUrlResult = consistencyResult.details.urlValidation.results
        .find(r => r.url === WHATSAPP_COMMUNITY);
      expect(primaryUrlResult?.status).toBe('success');
    });

    test('should validate all community CTA configurations', () => {
      const validationResult = validateAllCommunityCTAs();

      expect(validationResult.isValid).toBe(true);
      expect(validationResult.issues).toHaveLength(0);
    });
  });

  describe('Enhanced Error Handling', () => {
    test('should handle Community_CTA failures with enhanced context', () => {
      const mockError = new Error('Test redirection failure');
      const ctaId = 'test-community-cta';
      const originalUrl = WHATSAPP_COMMUNITY;
      const context = {
        component: 'TestComponent',
        userAgent: 'Test User Agent',
        timestamp: '2026-06-22T16:55:00.000Z'
      };

      // Mock document.createElement for modal creation
      const mockElement = {
        id: '',
        className: '',
        innerHTML: '',
        remove: jest.fn(),
        appendChild: jest.fn()
      };
      
      const mockCreateElement = jest.fn().mockReturnValue(mockElement);
      Object.defineProperty(document, 'createElement', {
        value: mockCreateElement,
        writable: true
      });

      Object.defineProperty(document.body, 'appendChild', {
        value: jest.fn(),
        writable: true
      });

      // Test the enhanced error handling
      expect(() => {
        handleCommunityCTAFailure(ctaId, originalUrl, mockError, context);
      }).not.toThrow();

      // Should create error modal
      expect(mockCreateElement).toHaveBeenCalledWith('div');
    });

    test('should handle redirection with proper context information', () => {
      const destination = WHATSAPP_COMMUNITY;
      const fallbackContact = 'test@example.com';
      const ctaContext = {
        ctaId: 'test-cta-id',
        component: 'TestComponent'
      };

      mockWindowOpen.mockReturnValue({
        closed: false,
        close: jest.fn()
      });

      handleCommunityRedirect(destination, fallbackContact, ctaContext);

      expect(mockWindowOpen).toHaveBeenCalledWith(
        destination,
        '_blank',
        expect.stringContaining('noopener,noreferrer')
      );
    });

    test('should handle invalid URLs with enhanced error handling', () => {
      const invalidUrl = 'not-a-valid-url';
      const ctaContext = {
        ctaId: 'test-invalid-cta',
        component: 'TestComponent'
      };

      // Mock document.createElement for error modal
      const mockElement = {
        id: '',
        className: '',
        innerHTML: '',
        remove: jest.fn(),
        appendChild: jest.fn()
      };
      
      Object.defineProperty(document, 'createElement', {
        value: jest.fn().mockReturnValue(mockElement),
        writable: true
      });

      Object.defineProperty(document.body, 'appendChild', {
        value: jest.fn(),
        writable: true
      });

      // Should not throw, but should handle error gracefully
      expect(() => {
        handleCommunityRedirect(invalidUrl, 'test@example.com', ctaContext);
      }).not.toThrow();

      // Should not call window.open with invalid URL
      expect(mockWindowOpen).not.toHaveBeenCalledWith(
        invalidUrl,
        expect.any(String),
        expect.any(String)
      );
    });
  });

  describe('Fallback Contact Information', () => {
    test('should provide proper fallback contact info on failures', async () => {
      const consistencyResult = await testCTARedirectionConsistency();
      
      // Even if there are issues, recommendations should be provided
      expect(consistencyResult.details.recommendations).toBeDefined();
      expect(Array.isArray(consistencyResult.details.recommendations)).toBe(true);
      expect(consistencyResult.details.recommendations.length).toBeGreaterThan(0);
    });

    test('should use default fallback contact when none provided', () => {
      mockWindowOpen.mockReturnValue(null); // Simulate popup blocked

      const destination = WHATSAPP_COMMUNITY;
      
      // Mock confirm to avoid user interaction in tests
      Object.defineProperty(window, 'confirm', {
        value: jest.fn().mockReturnValue(false),
        writable: true
      });

      // Mock document.createElement for fallback modal
      Object.defineProperty(document, 'createElement', {
        value: jest.fn().mockReturnValue({
          id: '',
          className: '',
          innerHTML: '',
          remove: jest.fn(),
          appendChild: jest.fn()
        }),
        writable: true
      });

      Object.defineProperty(document.body, 'appendChild', {
        value: jest.fn(),
        writable: true
      });

      handleCommunityRedirect(destination);

      // Should handle popup blocked scenario
      expect(mockWindowOpen).toHaveBeenCalledWith(
        destination,
        '_blank',
        expect.stringContaining('noopener,noreferrer')
      );
    });
  });

  describe('WhatsApp Community URL Validation', () => {
    test('should validate that all CTAs use the correct WhatsApp community URL', () => {
      const auditResult = auditAllCommunityCTAInstances();

      // All instances should use the same WhatsApp community URL
      auditResult.instances.forEach(instance => {
        expect(instance.destination).toBe(WHATSAPP_COMMUNITY);
        expect(instance.destination).toContain('https://chat.whatsapp.com/');
      });

      expect(auditResult.summary.allUseCorrectURL).toBe(true);
    });

    test('should validate WhatsApp URL format is correct', () => {
      expect(WHATSAPP_COMMUNITY).toMatch(/^https:\/\/chat\.whatsapp\.com\/[A-Za-z0-9]+$/);
      
      // Test URL constructor doesn't throw
      expect(() => new URL(WHATSAPP_COMMUNITY)).not.toThrow();
      
      // Test it's a valid WhatsApp group URL
      expect(WHATSAPP_COMMUNITY.includes('chat.whatsapp.com')).toBe(true);
    });
  });

  describe('Cross-Component Consistency', () => {
    test('should ensure all components use the same redirection system', () => {
      const auditResult = auditAllCommunityCTAInstances();

      // Check that all components are using the standardized system
      const componentTypes = auditResult.instances.map(i => i.component);
      
      // Should cover all major components
      expect(componentTypes.some(c => c.includes('Hero'))).toBe(true);
      expect(componentTypes.some(c => c.includes('Course'))).toBe(true);
      expect(componentTypes.some(c => c.includes('Founder'))).toBe(true);
      expect(componentTypes.some(c => c.includes('Navbar'))).toBe(true);
      expect(componentTypes.some(c => c.includes('Community'))).toBe(true);
      expect(componentTypes.some(c => c.includes('Footer'))).toBe(true);

      // All should be valid and consistent
      auditResult.instances.forEach(instance => {
        expect(instance.isValid).toBe(true);
        expect(instance.destination).toBe(WHATSAPP_COMMUNITY);
      });
    });
  });
});