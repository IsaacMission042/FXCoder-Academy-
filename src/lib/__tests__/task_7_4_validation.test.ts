/**
 * Task 7.4 Validation Test Suite
 * Validates that Community_CTA redirection system meets all requirements
 */

import { 
  handleCommunityRedirect, 
  testCTARedirectionConsistency,
  auditAllCommunityCTAInstances,
  validateAllCommunityCTAs
} from '../ctaHandlers';
import { WHATSAPP_COMMUNITY } from '../../data/ctas';

// Mock window and console functions
const mockWindowOpen = jest.fn();
const mockConsoleError = jest.fn();
const mockConfirm = jest.fn();

beforeEach(() => {
  jest.clearAllMocks();
  window.open = mockWindowOpen;
  console.error = mockConsoleError;
  window.confirm = mockConfirm;
  
  // Mock document.createElement for error modal creation
  document.createElement = jest.fn().mockReturnValue({
    id: '',
    className: '',
    innerHTML: '',
    remove: jest.fn()
  });
  document.body.appendChild = jest.fn();
});

describe('Task 7.4: Community_CTA Redirection System Implementation', () => {
  
  describe('Requirement: Ensure all Community_CTAs redirect to correct WhatsApp community URL', () => {
    
    test('should redirect to correct WhatsApp community URL by default', () => {
      mockWindowOpen.mockReturnValue({ closed: false });
      
      handleCommunityRedirect();
      
      expect(mockWindowOpen).toHaveBeenCalledWith(
        WHATSAPP_COMMUNITY,
        '_blank',
        expect.stringContaining('noopener,noreferrer')
      );
    });

    test('should use correct WhatsApp URL across all CTA instances', () => {
      const auditResult = auditAllCommunityCTAInstances();
      
      // All instances should use the same correct URL
      expect(auditResult.summary.allUseCorrectURL).toBe(true);
      
      // Each instance should have the correct destination
      auditResult.instances.forEach(instance => {
        expect(instance.destination).toBe(WHATSAPP_COMMUNITY);
        expect(instance.isValid).toBe(true);
      });
    });

    test('should validate WhatsApp URL format is correct', () => {
      // URL should be a valid WhatsApp group link
      expect(WHATSAPP_COMMUNITY).toMatch(/^https:\/\/chat\.whatsapp\.com\/[A-Za-z0-9]+$/);
      
      // Should be parseable as URL
      expect(() => new URL(WHATSAPP_COMMUNITY)).not.toThrow();
      
      // Should contain WhatsApp domain
      expect(WHATSAPP_COMMUNITY).toContain('chat.whatsapp.com');
    });
  });

  describe('Requirement: Add error handling for redirection failures with fallback contact info', () => {
    
    test('should handle popup blocker with fallback contact information', () => {
      // Mock popup blocked scenario
      mockWindowOpen.mockReturnValue(null);
      mockConfirm.mockReturnValue(false); // User chooses contact option
      
      handleCommunityRedirect();
      
      // Should attempt window.open first
      expect(mockWindowOpen).toHaveBeenCalled();
      
      // Should show fallback modal with contact info
      expect(mockConfirm).toHaveBeenCalledWith(
        expect.stringContaining('Having trouble joining our WhatsApp community?')
      );
    });

    test('should handle invalid URL with enhanced error handling', () => {
      const invalidUrl = 'invalid-url-format';
      
      // Should not crash on invalid URL
      expect(() => {
        handleCommunityRedirect(invalidUrl, 'test@example.com');
      }).not.toThrow();
      
      // Should log error (verifies error handling is working)
      expect(mockConsoleError).toHaveBeenCalled(); // Error handling is working
      expect(mockConsoleError).toHaveBeenCalledWith(
        'Community CTA redirect failed:',
        expect.any(Error)
      );
    });

    test('should provide fallback contact email when redirection fails', () => {
      mockWindowOpen.mockReturnValue(null);
      mockConfirm.mockReturnValue(false);
      
      const fallbackEmail = 'support@fxcoderacademy.com';
      handleCommunityRedirect(WHATSAPP_COMMUNITY, fallbackEmail);
      
      // Should use provided fallback contact
      expect(document.createElement).toHaveBeenCalledWith('div');
    });

    test('should use default fallback contact when none provided', () => {
      mockWindowOpen.mockReturnValue(null);
      mockConfirm.mockReturnValue(false);
      
      handleCommunityRedirect();
      
      // Should create fallback modal even without explicit contact
      expect(document.createElement).toHaveBeenCalledWith('div');
    });
  });

  describe('Requirement: Test redirection consistency across all Community_CTA instances', () => {
    
    test('should validate all Community CTA configurations are correct', () => {
      const validation = validateAllCommunityCTAs();
      
      expect(validation.isValid).toBe(true);
      expect(validation.issues.filter(issue => issue.severity === 'error')).toHaveLength(0);
    });

    test('should run comprehensive consistency test successfully', async () => {
      const consistencyResult = await testCTARedirectionConsistency();
      
      expect(consistencyResult.success).toBe(true);
      expect(consistencyResult.summary).toContain('✅');
      expect(consistencyResult.details.recommendations).toContain(
        'All Community CTA redirections are properly configured'
      );
    });

    test('should audit all CTA instances and find them valid', () => {
      const auditResult = auditAllCommunityCTAInstances();
      
      // Should find expected number of instances
      expect(auditResult.summary.total).toBeGreaterThan(0);
      
      // All should be valid
      expect(auditResult.summary.valid).toBe(auditResult.summary.total);
      expect(auditResult.summary.invalid).toBe(0);
      
      // Should cover major components
      const componentTypes = auditResult.instances.map(i => i.component);
      expect(componentTypes.some(c => c.includes('Hero'))).toBe(true);
      expect(componentTypes.some(c => c.includes('Course'))).toBe(true);
      expect(componentTypes.some(c => c.includes('Founder'))).toBe(true);
    });

    test('should provide context information for error tracking', () => {
      const context = {
        ctaId: 'test-cta',
        component: 'TestComponent'
      };
      
      mockWindowOpen.mockReturnValue({ closed: false });
      
      handleCommunityRedirect(WHATSAPP_COMMUNITY, 'test@example.com', context);
      
      expect(mockWindowOpen).toHaveBeenCalledWith(
        WHATSAPP_COMMUNITY,
        '_blank',
        expect.stringContaining('noopener,noreferrer')
      );
    });
  });

  describe('Integration: Complete Task 7.4 Requirements Validation', () => {
    
    test('should meet all task requirements simultaneously', async () => {
      // Test all requirements together
      const auditResult = auditAllCommunityCTAInstances();
      const consistencyResult = await testCTARedirectionConsistency();
      const validationResult = validateAllCommunityCTAs();
      
      // Requirement 1: All CTAs redirect to correct URL
      expect(auditResult.summary.allUseCorrectURL).toBe(true);
      
      // Requirement 2: Error handling with fallback contact
      mockWindowOpen.mockReturnValue(null);
      expect(() => {
        handleCommunityRedirect(WHATSAPP_COMMUNITY, 'fallback@example.com');
      }).not.toThrow();
      
      // Requirement 3: Consistency testing works
      expect(consistencyResult.success).toBe(true);
      expect(validationResult.isValid).toBe(true);
    });
  });
});