/**
 * CTA Handlers Test Suite
 * Tests the enhanced Community CTA redirection system for consistency and error handling
 */

import { 
  handleCommunityRedirect, 
  validateCTA, 
  testCommunityRedirects,
  validateAllCommunityCTAs,
  testCTARedirectionConsistency,
  trackCTAEvent,
  trackCTAError,
  getCTAErrorHistory,
  clearCTAErrorHistory
} from '../ctaHandlers';
import { WHATSAPP_COMMUNITY } from '../../data/ctas';

// Mock window.open and related functions
const mockWindowOpen = jest.fn();
const mockConsoleLog = jest.fn();
const mockConsoleError = jest.fn();
const mockAlert = jest.fn();
const mockConfirm = jest.fn();

// Store original functions
const originalWindowOpen = window.open;
const originalConsoleLog = console.log;
const originalConsoleError = console.error;
const originalAlert = window.alert;
const originalConfirm = window.confirm;

// Mock localStorage
const mockLocalStorage = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn()
};

// Mock sessionStorage
const mockSessionStorage = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn()
};

beforeEach(() => {
  // Reset mocks
  mockWindowOpen.mockReset();
  mockConsoleLog.mockReset();  
  mockConsoleError.mockReset();
  mockAlert.mockReset();
  mockConfirm.mockReset();
  mockLocalStorage.getItem.mockReset();
  mockLocalStorage.setItem.mockReset();
  mockLocalStorage.removeItem.mockReset();
  mockSessionStorage.getItem.mockReset();
  mockSessionStorage.setItem.mockReset();

  // Mock window functions
  window.open = mockWindowOpen;
  console.log = mockConsoleLog;
  console.error = mockConsoleError;
  window.alert = mockAlert;
  window.confirm = mockConfirm;
  
  // Mock storage
  Object.defineProperty(window, 'localStorage', {
    value: mockLocalStorage,
    writable: true
  });
  Object.defineProperty(window, 'sessionStorage', {
    value: mockSessionStorage,
    writable: true
  });
  
  // Mock document.createElement for modal testing
  const mockCreateElement = jest.fn().mockImplementation((tagName) => {
    const element = {
      innerHTML: '',
      className: '',
      id: '',
      remove: jest.fn(),
      closest: jest.fn().mockReturnValue({ remove: jest.fn() })
    };
    return element;
  });
  
  document.createElement = mockCreateElement;
  document.body.appendChild = jest.fn();
});

afterAll(() => {
  // Restore original functions
  window.open = originalWindowOpen;
  console.log = originalConsoleLog;
  console.error = originalConsoleError;
  window.alert = originalAlert;
  window.confirm = originalConfirm;
});

describe('Enhanced Community CTA Redirection System', () => {
  
  test('should redirect to default WhatsApp community when no destination provided', () => {
    mockWindowOpen.mockReturnValue({} as Window);
    
    handleCommunityRedirect();
    
    expect(mockWindowOpen).toHaveBeenCalledWith(
      WHATSAPP_COMMUNITY,
      '_blank',
      expect.stringContaining('noopener,noreferrer')
    );
  });

  test('should redirect to custom destination when provided', () => {
    const customUrl = 'https://chat.whatsapp.com/custom123';
    mockWindowOpen.mockReturnValue({} as Window);
    
    handleCommunityRedirect(customUrl);
    
    expect(mockWindowOpen).toHaveBeenCalledWith(
      customUrl,
      '_blank',
      expect.stringContaining('noopener,noreferrer')
    );
  });

  test('should handle popup blocker scenario with enhanced fallback', () => {
    // Mock blocked popup (returns null)
    mockWindowOpen.mockReturnValue(null);
    mockConfirm.mockReturnValue(false);
    
    handleCommunityRedirect();
    
    expect(mockWindowOpen).toHaveBeenCalled();
    // Should trigger enhanced fallback logic
    expect(mockConfirm).toHaveBeenCalledWith(
      expect.stringContaining('Having trouble joining our WhatsApp community?')
    );
  });

  test('should handle invalid URL with enhanced error handling', () => {
    const invalidUrl = 'not-a-url';
    mockConfirm.mockReturnValue(false);
    
    handleCommunityRedirect(invalidUrl);
    
    // Should not call window.open with invalid URL
    expect(mockWindowOpen).not.toHaveBeenCalledWith(invalidUrl, expect.any(String), expect.any(String));
    // Should trigger enhanced error handling
    expect(mockConsoleError).toHaveBeenCalledWith(
      'Community CTA redirect failed:',
      expect.any(Error)
    );
  });

  test('should handle mobile device redirection differently', () => {
    // Mock mobile user agent
    Object.defineProperty(navigator, 'userAgent', {
      value: 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_0 like Mac OS X)',
      writable: true
    });
    
    // Mock location assignment for mobile
    const mockLocationAssign = jest.fn();
    Object.defineProperty(window, 'location', {
      value: { href: '', assign: mockLocationAssign },
      writable: true
    });
    
    handleCommunityRedirect();
    
    // On mobile, should use location.href instead of window.open
    expect(window.location.href).toBe(WHATSAPP_COMMUNITY);
  });

  test('should show enhanced modal for copy link scenario', () => {
    mockWindowOpen.mockReturnValue(null);
    mockConfirm.mockReturnValue(true);
    
    // Mock clipboard API
    Object.assign(navigator, {
      clipboard: {
        writeText: jest.fn().mockResolvedValue(undefined)
      }
    });
    
    handleCommunityRedirect();
    
    expect(mockConfirm).toHaveBeenCalled();
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith(WHATSAPP_COMMUNITY);
  });
});

describe('Enhanced CTA Validation', () => {
  
  test('should validate community CTA correctly', () => {
    const validCommunityCTA = {
      type: 'community-cta',
      action: 'redirect-whatsapp',
      destination: WHATSAPP_COMMUNITY
    };
    
    expect(validateCTA(validCommunityCTA)).toBe(true);
  });

  test('should invalidate community CTA without destination', () => {
    const invalidCommunityCTA = {
      type: 'community-cta', 
      action: 'redirect-whatsapp'
      // missing destination
    };
    
    expect(validateCTA(invalidCommunityCTA)).toBe(false);
  });

  test('should validate all community CTAs configuration', () => {
    const validation = validateAllCommunityCTAs();
    
    expect(validation).toHaveProperty('isValid');
    expect(validation).toHaveProperty('issues');
    expect(Array.isArray(validation.issues)).toBe(true);
  });

  test('should test CTA redirection consistency', async () => {
    const consistencyTest = await testCTARedirectionConsistency();
    
    expect(consistencyTest).toHaveProperty('success');
    expect(consistencyTest).toHaveProperty('summary');
    expect(consistencyTest).toHaveProperty('details');
    expect(consistencyTest.details).toHaveProperty('ctaValidation');
    expect(consistencyTest.details).toHaveProperty('urlValidation');
    expect(consistencyTest.details).toHaveProperty('recommendations');
  });
});

describe('Enhanced Community Redirect Testing', () => {
  
  test('should test enhanced community redirects with detailed results', async () => {
    const results = await testCommunityRedirects();
    
    expect(results).toHaveProperty('success');
    expect(results).toHaveProperty('results');
    expect(Array.isArray(results.results)).toBe(true);
    
    // Should include the main WhatsApp community URL in results
    const whatsappResult = results.results.find(r => r.url === WHATSAPP_COMMUNITY);
    expect(whatsappResult).toBeDefined();
    expect(whatsappResult?.status).toBe('success');
    
    // Should test various URL formats
    expect(results.results.length).toBeGreaterThan(1);
    
    // Should include error cases for testing
    const errorResults = results.results.filter(r => r.status === 'error');
    expect(errorResults.length).toBeGreaterThan(0);
  });

  test('should handle empty URLs in testing', async () => {
    const results = await testCommunityRedirects();
    
    // Should include test for empty URL
    const emptyUrlResult = results.results.find(r => r.url === '(empty)');
    expect(emptyUrlResult).toBeDefined();
    expect(emptyUrlResult?.status).toBe('error');
    expect(emptyUrlResult?.message).toContain('Empty URL');
  });
});

describe('Enhanced CTA Event Tracking', () => {
  
  test('should track CTA events with enhanced data', () => {
    const eventName = 'community-redirect-success';
    const ctaId = WHATSAPP_COMMUNITY;
    const successMetrics = {
      loadTime: 150,
      deviceType: 'desktop'
    };
    
    mockSessionStorage.getItem.mockReturnValue('test-session-id');
    
    trackCTAEvent(eventName, ctaId, undefined, successMetrics);
    
    expect(mockConsoleLog).toHaveBeenCalledWith(
      'CTA Event:',
      expect.objectContaining({
        event: eventName,
        ctaId,
        timestamp: expect.any(String),
        url: expect.any(String),
        sessionId: 'test-session-id',
        loadTime: 150,
        deviceType: 'desktop'
      })
    );
  });

  test('should track CTA errors with detailed context', () => {
    const ctaType = 'community-cta';
    const ctaId = 'test-cta';
    const error = 'Test error message';
    const failureContext = {
      attemptedUrl: 'https://test.com',
      failureReason: 'popup-blocked',
      userDevice: 'mobile'
    };
    
    mockLocalStorage.getItem.mockReturnValue('[]');
    
    trackCTAError(ctaType, ctaId, error, undefined, failureContext);
    
    expect(mockConsoleError).toHaveBeenCalledWith(
      'CTA Error:',
      expect.objectContaining({
        type: ctaType,
        id: ctaId,
        error,
        timestamp: expect.any(String),
        userAgent: expect.any(String),
        url: expect.any(String),
        viewport: expect.any(String),
        attemptedUrl: 'https://test.com',
        failureReason: 'popup-blocked',
        userDevice: 'mobile'
      })
    );
    
    // Should store error in localStorage
    expect(mockLocalStorage.setItem).toHaveBeenCalledWith(
      'fxcoder-cta-errors',
      expect.any(String)
    );
  });

  test('should manage CTA error history', () => {
    const mockErrors = [
      { type: 'community-cta', error: 'test error 1' },
      { type: 'community-cta', error: 'test error 2' }
    ];
    
    mockLocalStorage.getItem.mockReturnValue(JSON.stringify(mockErrors));
    
    const errorHistory = getCTAErrorHistory();
    expect(errorHistory).toEqual(mockErrors);
    
    clearCTAErrorHistory();
    expect(mockLocalStorage.removeItem).toHaveBeenCalledWith('fxcoder-cta-errors');
  });

  test('should handle localStorage errors gracefully', () => {
    mockLocalStorage.getItem.mockImplementation(() => {
      throw new Error('Storage error');
    });
    
    const errorHistory = getCTAErrorHistory();
    expect(errorHistory).toEqual([]);
    
    mockLocalStorage.removeItem.mockImplementation(() => {
      throw new Error('Storage error');  
    });
    
    // Should not throw when clearing fails
    expect(() => clearCTAErrorHistory()).not.toThrow();
  });
});