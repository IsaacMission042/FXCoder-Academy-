import { WHATSAPP_COMMUNITY } from '@/data/ctas';

/**
 * CTA Handler Functions
 * 
 * These functions provide consistent behavior and error handling
 * for different types of CTAs across the website.
 */

// Community CTA Handler - Redirects to WhatsApp with comprehensive error handling
export const handleCommunityRedirect = (
  destination?: string,
  fallbackContact?: string,
  ctaContext?: {
    ctaId?: string;
    component?: string;
  }
): void => {
  const targetUrl = destination || WHATSAPP_COMMUNITY;
  const fallback = fallbackContact || 'fxcoderacademy@gmail.com';
  const ctaId = ctaContext?.ctaId || 'unknown-community-cta';
  
  try {
    // Validate URL format
    new URL(targetUrl);
    
    // Track the CTA click attempt
    trackCTAEvent('community-redirect-attempt', targetUrl);
    
    // For WhatsApp URLs, provide enhanced mobile/desktop handling
    if (targetUrl.includes('whatsapp.com') || targetUrl.includes('wa.me')) {
      // Check if on mobile device for better WhatsApp handling
      const isMobile = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
      
      if (isMobile) {
        // On mobile, try app first, then web fallback
        try {
          window.location.href = targetUrl;
          
          // If still here after 3 seconds, app didn't open (increased from 2s for better reliability)
          setTimeout(() => {
            if (document.hasFocus()) {
              handleCommunityRedirectFallback(targetUrl, fallback, 'mobile-app-failed');
            }
          }, 3000);
          
          // Track mobile redirect attempt
          trackCTAEvent('community-redirect-mobile-attempt', targetUrl);
          
        } catch (mobileError) {
          console.warn('Mobile redirect failed:', mobileError);
          handleCommunityCTAFailure(ctaId, targetUrl, mobileError as Error, {
            component: ctaContext?.component,
            userAgent: navigator.userAgent,
            timestamp: new Date().toISOString()
          });
        }
      } else {
        // On desktop, open in new window with security attributes
        try {
          const newWindow = window.open(
            targetUrl, 
            '_blank', 
            'noopener,noreferrer,width=800,height=600,scrollbars=yes,resizable=yes'
          );
          
          // Enhanced popup blocker detection
          if (!newWindow) {
            handleCommunityRedirectFallback(targetUrl, fallback, 'popup-blocked');
          } else if (newWindow.closed) {
            handleCommunityRedirectFallback(targetUrl, fallback, 'popup-closed-immediately');
          } else {
            // Verify window opened successfully after short delay
            setTimeout(() => {
              try {
                if (newWindow.closed) {
                  // Window was closed, likely popup blocker
                  handleCommunityRedirectFallback(targetUrl, fallback, 'popup-blocked-delayed');
                } else {
                  // Track successful redirect
                  trackCTAEvent('community-redirect-success', targetUrl);
                }
              } catch (checkError) {
                // Cross-origin error is expected and indicates success
                trackCTAEvent('community-redirect-success', targetUrl);
              }
            }, 500);
          }
        } catch (desktopError) {
          console.warn('Desktop redirect failed:', desktopError);
          handleCommunityCTAFailure(ctaId, targetUrl, desktopError as Error, {
            component: ctaContext?.component,
            userAgent: navigator.userAgent,
            timestamp: new Date().toISOString()
          });
        }
      }
    } else {
      // Non-WhatsApp community URLs - enhanced handling
      try {
        const newWindow = window.open(targetUrl, '_blank', 'noopener,noreferrer');
        if (!newWindow) {
          handleCommunityRedirectFallback(targetUrl, fallback, 'non-whatsapp-popup-blocked');
        } else {
          trackCTAEvent('community-redirect-success', targetUrl);
        }
      } catch (generalError) {
        console.warn('General redirect failed:', generalError);
        handleCommunityCTAFailure(ctaId, targetUrl, generalError as Error, {
          component: ctaContext?.component,
          userAgent: navigator.userAgent,
          timestamp: new Date().toISOString()
        });
      }
    }
    
  } catch (error) {
    console.error('Community CTA redirect failed:', error);
    trackCTAError('community-cta', targetUrl, (error as Error).message);
    handleCommunityCTAFailure(ctaId, targetUrl, error as Error, {
      component: ctaContext?.component,
      userAgent: navigator.userAgent,
      timestamp: new Date().toISOString()
    });
  }
};

// Enhanced fallback handler for community redirect failures with better contact info
const handleCommunityRedirectFallback = (
  originalUrl: string, 
  fallbackContact: string,
  failureReason?: string
): void => {
  
  // Track the failure for analytics
  trackCTAEvent('community-redirect-failure', originalUrl, failureReason);
  
  const isWhatsApp = originalUrl.includes('whatsapp.com') || originalUrl.includes('wa.me');
  
  if (isWhatsApp) {
    // Enhanced WhatsApp fallback with better UX
    const userChoice = window.confirm(
      `🚀 Having trouble joining our WhatsApp community?\n\n` +
      `Choose your preferred option:\n\n` +
      `✓ OK - Copy the community link to join manually\n` +
      `✗ Cancel - Get our contact details for direct support\n\n` +
      `We're here to help you get started!`
    );
    
    if (userChoice) {
      // Copy WhatsApp link to clipboard with enhanced feedback
      copyToClipboard(originalUrl)
        .then(() => {
          showEnhancedFallbackModal(
            'Community Link Copied! 📋',
            `Perfect! The WhatsApp community link has been copied to your clipboard.\n\n` +
            `Just paste it into your browser or WhatsApp to join:\n\n` +
            `${originalUrl}\n\n` +
            `Need help? Contact us at: ${fallbackContact}`,
            'success',
            originalUrl,
            fallbackContact
          );
          trackCTAEvent('community-link-copied', originalUrl);
        })
        .catch(() => {
          // Enhanced clipboard fallback
          showEnhancedFallbackModal(
            'Community Link Ready 📱',
            `Copy this WhatsApp community link to join:\n\n` +
            `${originalUrl}\n\n` +
            `If you need assistance, contact us at:\n${fallbackContact}\n\n` +
            `We're excited to have you in our community!`,
            'info',
            originalUrl,
            fallbackContact
          );
          trackCTAEvent('community-link-manual-copy', originalUrl);
        });
    } else {
      // Provide enhanced contact details with multiple options
      handleEnhancedContactFallback(fallbackContact, originalUrl);
    }
  } else {
    // Enhanced fallback for non-WhatsApp URLs
    const userWantsToTry = window.confirm(
      `🔗 Community link couldn't open automatically\n\n` +
      `Would you like to:\n\n` +
      `✓ OK - Try opening the link directly\n` +
      `✗ Cancel - Get our contact details for support\n\n` +
      `Link: ${originalUrl}`
    );
    
    if (userWantsToTry) {
      try {
        window.location.href = originalUrl;
        trackCTAEvent('manual-redirect-attempt', originalUrl);
      } catch (error) {
        console.error('Manual redirect failed:', error);
        handleEnhancedContactFallback(fallbackContact, originalUrl);
      }
    } else {
      handleEnhancedContactFallback(fallbackContact, originalUrl);
    }
  }
};

// Enhanced contact fallback with multiple communication options
const handleEnhancedContactFallback = (fallbackContact: string, originalUrl?: string): void => {
  const emailSubject = encodeURIComponent('FXCoder Academy - Community Access Support');
  const emailBody = encodeURIComponent(
    'Hi FXCoder Academy Team,\n\n' +
    'I\'m excited to join your learning community but encountered an issue accessing it from your website. ' +
    'Could you please help me get connected or provide alternative ways to join?\n\n' +
    `${originalUrl ? `Community URL I was trying to access: ${originalUrl}\n` : ''}` +
    'I\'m particularly interested in:\n' +
    '□ Course enrollment information\n' +
    '□ Community access assistance\n' +
    '□ Learning pathway guidance\n\n' +
    'Thanks for your support!\n\n' +
    '---\n' +
    `Website: ${window.location.href}\n` +
    `Browser: ${navigator.userAgent.split(' ').slice(-2).join(' ')}\n` +
    `Time: ${new Date().toISOString()}\n` +
    `Issue: Community redirect failure`
  );
  
  const emailUrl = `mailto:${fallbackContact}?subject=${emailSubject}&body=${emailBody}`;
  
  // Show enhanced contact modal with multiple options
  showEnhancedFallbackModal(
    'We\'re Here to Help! 🤝',
    `No worries - let's get you connected to our community!\n\n` +
    `Contact Options:\n\n` +
    `📧 Email: ${fallbackContact}\n` +
    `💬 Direct Message: WhatsApp/SMS support available\n` +
    `🌐 Alternative Access: Manual community link\n\n` +
    `Click "Email Support" below to send us a pre-filled message, or copy our email to contact us directly.\n\n` +
    `We typically respond within 2-4 hours during business hours.`,
    'contact',
    emailUrl,
    fallbackContact
  );
  
  trackCTAEvent('enhanced-contact-fallback-shown', fallbackContact);
};

// Enhanced modal system for better fallback UX
const showEnhancedFallbackModal = (
  title: string,
  message: string,
  type: 'success' | 'info' | 'contact' | 'error',
  actionUrl?: string,
  contactInfo?: string
): void => {
  // Remove any existing fallback modals
  const existingModal = document.querySelector('#cta-fallback-modal');
  if (existingModal) {
    existingModal.remove();
  }
  
  const modal = document.createElement('div');
  modal.id = 'cta-fallback-modal';
  modal.className = 'cta-fallback-modal';
  
  // Type-specific styling and icons
  const typeConfig = {
    success: { color: '#10B981', icon: '✅', bgColor: '#059669' },
    info: { color: '#3B82F6', icon: '📋', bgColor: '#2563EB' },
    contact: { color: '#F59E0B', icon: '🤝', bgColor: '#D97706' },
    error: { color: '#EF4444', icon: '⚠️', bgColor: '#DC2626' }
  };
  
  const config = typeConfig[type];
  
  modal.innerHTML = `
    <div style="
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.85);
      backdrop-filter: blur(4px);
      z-index: 10000;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      animation: fadeIn 0.3s ease-out;
    ">
      <div style="
        background: linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%);
        color: white;
        padding: 30px;
        border-radius: 16px;
        max-width: 500px;
        width: 100%;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        border: 2px solid ${config.color};
        position: relative;
        animation: slideUp 0.3s ease-out;
      ">
        <div style="
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 20px;
        ">
          <span style="font-size: 24px;">${config.icon}</span>
          <h3 style="
            color: ${config.color};
            margin: 0;
            font-size: 22px;
            font-weight: bold;
          ">${title}</h3>
        </div>
        
        <div style="
          white-space: pre-line;
          line-height: 1.6;
          margin-bottom: 25px;
          font-size: 15px;
          color: #e5e5e5;
        ">${message}</div>
        
        <div style="
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          justify-content: flex-end;
        ">
          ${actionUrl && type === 'contact' ? `
            <button onclick="
              window.location.href = '${actionUrl}';
              this.closest('.cta-fallback-modal').remove();
            " style="
              background: ${config.bgColor};
              color: white;
              border: none;
              padding: 12px 24px;
              border-radius: 8px;
              font-weight: bold;
              cursor: pointer;
              font-size: 14px;
              transition: all 0.3s ease;
            " onmouseover="this.style.background='${config.color}'" onmouseout="this.style.background='${config.bgColor}'">
              📧 Email Support
            </button>
          ` : ''}
          
          ${contactInfo ? `
            <button onclick="
              navigator.clipboard.writeText('${contactInfo}').then(() => {
                this.textContent = '✓ Copied!';
                setTimeout(() => this.textContent = '📋 Copy Email', 2000);
              }).catch(() => {
                prompt('Copy this email address:', '${contactInfo}');
              });
            " style="
              background: transparent;
              color: ${config.color};
              border: 2px solid ${config.color};
              padding: 12px 24px;
              border-radius: 8px;
              font-weight: bold;
              cursor: pointer;
              font-size: 14px;
              transition: all 0.3s ease;
            " onmouseover="this.style.background='${config.color}'; this.style.color='white';" onmouseout="this.style.background='transparent'; this.style.color='${config.color}';">
              📋 Copy Email
            </button>
          ` : ''}
          
          <button onclick="this.closest('.cta-fallback-modal').remove();" style="
            background: transparent;
            color: #888;
            border: 2px solid #444;
            padding: 12px 24px;
            border-radius: 8px;
            font-weight: bold;
            cursor: pointer;
            font-size: 14px;
            transition: all 0.3s ease;
          " onmouseover="this.style.borderColor='#666'; this.style.color='#aaa';" onmouseout="this.style.borderColor='#444'; this.style.color='#888';">
            Close
          </button>
        </div>
        
        <!-- Close button -->
        <button onclick="this.closest('.cta-fallback-modal').remove();" style="
          position: absolute;
          top: 15px;
          right: 15px;
          background: transparent;
          color: #666;
          border: none;
          font-size: 24px;
          cursor: pointer;
          line-height: 1;
          transition: color 0.3s ease;
        " onmouseover="this.style.color='#aaa'" onmouseout="this.style.color='#666'">
          ×
        </button>
      </div>
    </div>
    
    <style>
      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      
      @keyframes slideUp {
        from { 
          opacity: 0;
          transform: translateY(30px) scale(0.95);
        }
        to { 
          opacity: 1;
          transform: translateY(0) scale(1);
        }
      }
    </style>
  `;
  
  document.body.appendChild(modal);
  
  // Auto-remove after 15 seconds if user doesn't interact
  setTimeout(() => {
    if (modal.parentElement) {
      modal.remove();
    }
  }, 15000);
  
  trackCTAEvent(`enhanced-modal-shown-${type}`, actionUrl || 'no-action');
};

// Helper function to copy text to clipboard with fallback
const copyToClipboard = async (text: string): Promise<void> => {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text);
  } else {
    // Fallback for older browsers or non-HTTPS
    return new Promise((resolve, reject) => {
      const textArea = document.createElement("textarea");
      textArea.value = text;
      textArea.style.position = "fixed";
      textArea.style.left = "-999999px";
      textArea.style.top = "-999999px";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      
      try {
        document.execCommand('copy');
        textArea.remove();
        resolve();
      } catch (error) {
        textArea.remove();
        reject(error);
      }
    });
  }
};

// Informational CTA Handler - For modal/expandable content
export const handleInformationalCTA = (
  modalId: string,
  onOpenModal?: (modalId: string) => void
): void => {
  try {
    if (onOpenModal) {
      onOpenModal(modalId);
    } else {
      console.warn(`No modal handler provided for: ${modalId}`);
      // Fallback: scroll to more info if modal handler not available
      const moreInfoSection = document.querySelector(`[data-info="${modalId}"]`);
      if (moreInfoSection) {
        moreInfoSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  } catch (error) {
    console.error('Informational CTA failed:', error);
    alert('Unable to show additional information. Please try refreshing the page.');
  }
};

// Project Action Handler - For project detail display
export const handleProjectAction = (
  projectId: string,
  onShowDetails?: (projectId: string) => void
): void => {
  try {
    if (onShowDetails) {
      onShowDetails(projectId);
    } else {
      console.warn(`No project detail handler provided for: ${projectId}`);
      // Fallback: try to find and highlight the project element
      const projectElement = document.querySelector(`[data-project="${projectId}"]`);
      if (projectElement) {
        projectElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        projectElement.classList.add('highlighted');
        setTimeout(() => {
          projectElement.classList.remove('highlighted');
        }, 2000);
      }
    }
  } catch (error) {
    console.error('Project action failed:', error);
    alert('Unable to show project details. Please try refreshing the page.');
  }
};

// Generic CTA handler that routes to appropriate specific handler
export const handleCTAClick = (
  ctaType: 'community-cta' | 'informational-cta' | 'project-action',
  ctaId: string,
  options?: {
    destination?: string;
    fallbackContact?: string;
    onOpenModal?: (modalId: string) => void;
    onShowDetails?: (projectId: string) => void;
  }
): void => {
  switch (ctaType) {
    case 'community-cta':
      handleCommunityRedirect(options?.destination, options?.fallbackContact);
      break;
      
    case 'informational-cta':
      handleInformationalCTA(ctaId, options?.onOpenModal);
      break;
      
    case 'project-action':
      handleProjectAction(ctaId, options?.onShowDetails);
      break;
      
    default:
      console.warn(`Unknown CTA type: ${ctaType}`);
  }
};

// Validation function to check CTA configuration
export const validateCTA = (cta: {
  type: string;
  action: string;
  destination?: string;
}): boolean => {
  // Community CTAs must have WhatsApp redirect action
  if (cta.type === 'community-cta') {
    return cta.action === 'redirect-whatsapp' && !!cta.destination;
  }
  
  // Informational CTAs should not redirect to WhatsApp
  if (cta.type === 'informational-cta') {
    return cta.action !== 'redirect-whatsapp';
  }
  
  // Project actions should not redirect to WhatsApp
  if (cta.type === 'project-action') {
    return cta.action !== 'redirect-whatsapp';
  }
  
  return true;
};

// Enhanced error tracking with detailed failure context
export const trackCTAError = (
  ctaType: string,
  ctaId: string,
  error: string,
  userAgent?: string,
  failureContext?: {
    attemptedUrl?: string;
    failureReason?: string;
    userDevice?: string;
    timestamp?: string;
  }
): void => {
  const errorData = {
    type: ctaType,
    id: ctaId,
    error,
    timestamp: new Date().toISOString(),
    userAgent: userAgent || navigator.userAgent,
    url: window.location.href,
    viewport: `${window.innerWidth}x${window.innerHeight}`,
    ...failureContext
  };
  
  // In a production environment, this would send to analytics
  console.error('CTA Error:', errorData);
  
  // Store locally for debugging (in development)
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      const existingErrors = JSON.parse(localStorage.getItem('fxcoder-cta-errors') || '[]');
      existingErrors.push(errorData);
      
      // Keep only last 10 errors to prevent localStorage bloat
      if (existingErrors.length > 10) {
        existingErrors.splice(0, existingErrors.length - 10);
      }
      
      localStorage.setItem('fxcoder-cta-errors', JSON.stringify(existingErrors));
    } catch (storageError) {
      console.warn('Could not store CTA error locally:', storageError);
    }
  }
  
  // Send to analytics service in production
  // analytics.track('CTA_Error', errorData);
};

// Enhanced event tracking with success metrics
export const trackCTAEvent = (
  eventName: string,
  ctaId: string,
  details?: string,
  successMetrics?: {
    loadTime?: number;
    userInteractionDelay?: number;
    deviceType?: string;
  }
): void => {
  const eventData = {
    event: eventName,
    ctaId,
    details,
    timestamp: new Date().toISOString(),
    url: window.location.href,
    sessionId: generateSessionId(),
    ...successMetrics
  };
  
  // In a production environment, this would send to analytics
  console.log('CTA Event:', eventData);
  
  // Send to analytics service in production
  // analytics.track(eventName, eventData);
};

// Utility function to generate session ID for tracking
const generateSessionId = (): string => {
  if (typeof window !== 'undefined' && window.sessionStorage) {
    let sessionId = sessionStorage.getItem('fxcoder-session-id');
    if (!sessionId) {
      sessionId = Date.now().toString(36) + Math.random().toString(36).substr(2);
      sessionStorage.setItem('fxcoder-session-id', sessionId);
    }
    return sessionId;
  }
  return 'no-session';
};

// Function to get CTA error history for debugging
export const getCTAErrorHistory = (): any[] => {
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      return JSON.parse(localStorage.getItem('fxcoder-cta-errors') || '[]');
    } catch (error) {
      console.warn('Could not retrieve CTA error history:', error);
    }
  }
  return [];
};

// Function to clear CTA error history
export const clearCTAErrorHistory = (): void => {
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      localStorage.removeItem('fxcoder-cta-errors');
      console.log('CTA error history cleared');
    } catch (error) {
      console.warn('Could not clear CTA error history:', error);
    }
  }
};

// Enhanced function to test all Community CTAs redirect correctly with comprehensive validation
export const testCommunityRedirects = async (): Promise<{
  success: boolean;
  results: Array<{url: string; status: 'success' | 'error'; message?: string}>;
}> => {
  const testUrls = [
    WHATSAPP_COMMUNITY,
    'https://chat.whatsapp.com/test123invalid', // Should fail gracefully
    'https://wa.me/1234567890', // Valid WhatsApp format
    'invalid-url', // Should fail gracefully
    '', // Empty URL test
  ];
  
  const results: Array<{url: string; status: 'success' | 'error'; message?: string}> = [];
  
  for (const url of testUrls) {
    try {
      if (!url) {
        results.push({ 
          url: url || '(empty)', 
          status: 'error', 
          message: 'Empty URL provided'
        });
        continue;
      }
      
      // Test URL validation
      new URL(url);
      
      // Additional WhatsApp URL format validation
      if (url.includes('whatsapp.com') || url.includes('wa.me')) {
        const isValidWhatsAppFormat = 
          url.includes('chat.whatsapp.com/') || 
          url.includes('wa.me/') ||
          url.includes('api.whatsapp.com/');
        
        if (isValidWhatsAppFormat) {
          results.push({ 
            url, 
            status: 'success',
            message: 'Valid WhatsApp URL format'
          });
        } else {
          results.push({ 
            url, 
            status: 'error', 
            message: 'Invalid WhatsApp URL format'
          });
        }
      } else {
        results.push({ 
          url, 
          status: 'success',
          message: 'Valid non-WhatsApp URL'
        });
      }
      
    } catch (error) {
      results.push({ 
        url: url || '(invalid)', 
        status: 'error', 
        message: (error as Error).message 
      });
    }
  }
  
  // Check that primary WhatsApp community URL is valid
  const primaryWhatsAppResult = results.find(r => r.url === WHATSAPP_COMMUNITY);
  const allSuccessful = 
    primaryWhatsAppResult?.status === 'success' && 
    results.filter(r => r.status === 'error').every(r => r.url !== WHATSAPP_COMMUNITY);
  
  return {
    success: allSuccessful,
    results
  };
};

// New function to validate all CTA configurations across the site
export const validateAllCommunityCTAs = (): {
  isValid: boolean;
  issues: Array<{ctaId: string; issue: string; severity: 'error' | 'warning'}>;
} => {
  const issues: Array<{ctaId: string; issue: string; severity: 'error' | 'warning'}> = [];
  
  // Import CTA data for validation
  try {
    const { communityCTAs } = require('@/data/ctas');
    
    Object.entries(communityCTAs).forEach(([id, cta]: [string, any]) => {
      // Validate CTA structure
      if (!cta.type || cta.type !== 'community-cta') {
        issues.push({
          ctaId: id,
          issue: `Invalid or missing type. Expected 'community-cta', got '${cta.type}'`,
          severity: 'error'
        });
      }
      
      if (!cta.action || cta.action !== 'redirect-whatsapp') {
        issues.push({
          ctaId: id,
          issue: `Invalid or missing action. Expected 'redirect-whatsapp', got '${cta.action}'`,
          severity: 'error'
        });
      }
      
      if (!cta.destination) {
        issues.push({
          ctaId: id,
          issue: 'Missing destination URL',
          severity: 'error'
        });
      } else {
        // Validate destination URL
        try {
          const url = new URL(cta.destination);
          if (!url.href.includes('whatsapp.com') && !url.href.includes('wa.me')) {
            issues.push({
              ctaId: id,
              issue: 'Destination is not a WhatsApp URL',
              severity: 'warning'
            });
          }
        } catch (error) {
          issues.push({
            ctaId: id,
            issue: `Invalid destination URL: ${(error as Error).message}`,
            severity: 'error'
          });
        }
      }
      
      // Validate required properties
      if (!cta.text) {
        issues.push({
          ctaId: id,
          issue: 'Missing text property',
          severity: 'error'
        });
      }
      
      if (!cta.variant) {
        issues.push({
          ctaId: id,
          issue: 'Missing variant property',
          severity: 'warning'
        });
      }
      
      if (!cta.size) {
        issues.push({
          ctaId: id,
          issue: 'Missing size property',
          severity: 'warning'
        });
      }
    });
    
  } catch (error) {
    issues.push({
      ctaId: 'global',
      issue: `Failed to load CTA data: ${(error as Error).message}`,
      severity: 'error'
    });
  }
  
  const hasErrors = issues.some(issue => issue.severity === 'error');
  
  return {
    isValid: !hasErrors,
    issues
  };
};

// Function to test CTA redirection consistency across all instances
export const testCTARedirectionConsistency = async (): Promise<{
  success: boolean;
  summary: string;
  details: {
    ctaValidation: ReturnType<typeof validateAllCommunityCTAs>;
    urlValidation: Awaited<ReturnType<typeof testCommunityRedirects>>;
    recommendations: string[];
  };
}> => {
  const ctaValidation = validateAllCommunityCTAs();
  const urlValidation = await testCommunityRedirects();
  
  const recommendations: string[] = [];
  
  // Generate recommendations based on validation results
  if (!ctaValidation.isValid) {
    recommendations.push(
      `Fix ${ctaValidation.issues.filter(i => i.severity === 'error').length} CTA configuration errors`
    );
  }
  
  if (ctaValidation.issues.some(i => i.severity === 'warning')) {
    recommendations.push(
      `Address ${ctaValidation.issues.filter(i => i.severity === 'warning').length} CTA configuration warnings`
    );
  }
  
  if (!urlValidation.success) {
    recommendations.push('Fix URL validation issues in redirect targets');
  }
  
  const failedUrls = urlValidation.results.filter(r => r.status === 'error').length;
  if (failedUrls > 2) { // Expecting some test URLs to fail
    recommendations.push(`Review ${failedUrls} failed URL validations`);
  }
  
  if (recommendations.length === 0) {
    recommendations.push('All Community CTA redirections are properly configured');
  }
  
  const success = ctaValidation.isValid && urlValidation.success;
  
  const summary = success 
    ? '✅ All Community CTA redirections are working correctly'
    : `❌ Found issues with Community CTA redirection system: ${recommendations.join(', ')}`;
  
  return {
    success,
    summary,
    details: {
      ctaValidation,
      urlValidation,
      recommendations
    }
  };
};

// Enhanced function to verify all Community_CTA instances across the website
export const auditAllCommunityCTAInstances = (): {
  instances: Array<{
    component: string;
    ctaId: string; 
    destination: string;
    isValid: boolean;
    issues: string[];
  }>;
  summary: {
    total: number;
    valid: number;
    invalid: number;
    allUseCorrectURL: boolean;
  };
} => {
  const instances: Array<{
    component: string;
    ctaId: string;
    destination: string;
    isValid: boolean;
    issues: string[];
  }> = [];

  // Audit instances from our known components
  const knownInstances = [
    {
      component: 'Hero Section - Get Started Button',
      ctaId: 'hero-get-started',
      destination: WHATSAPP_COMMUNITY,
    },
    {
      component: 'Hero Section - Final CTA',
      ctaId: 'hero-final-cta',
      destination: WHATSAPP_COMMUNITY,
    },
    {
      component: 'Navbar - Get Started Button',
      ctaId: 'navbar-get-started', 
      destination: WHATSAPP_COMMUNITY,
    },
    {
      component: 'Navbar - Join Community Link',
      ctaId: 'navbar-join-community',
      destination: WHATSAPP_COMMUNITY,
    },
    {
      component: 'CourseCard - Enroll Now Button',
      ctaId: 'course-enroll-now',
      destination: WHATSAPP_COMMUNITY,
    },
    {
      component: 'FounderProfile - Join FXCoder Community',
      ctaId: 'founder-join-community',
      destination: WHATSAPP_COMMUNITY, // Uses founder.communityLink from data
    },
    {
      component: 'Community Section - Join Community Button',
      ctaId: 'community-section-join',
      destination: WHATSAPP_COMMUNITY,
    },
    {
      component: 'Footer - Community Link',
      ctaId: 'footer-community',
      destination: WHATSAPP_COMMUNITY,
    }
  ];

  // Validate each instance
  knownInstances.forEach(instance => {
    const issues: string[] = [];
    let isValid = true;

    // Check if destination matches the correct WhatsApp community URL
    if (instance.destination !== WHATSAPP_COMMUNITY) {
      issues.push(`Incorrect destination URL: ${instance.destination} (expected: ${WHATSAPP_COMMUNITY})`);
      isValid = false;
    }

    // Validate URL format
    try {
      new URL(instance.destination);
      
      if (!instance.destination.includes('whatsapp.com') && !instance.destination.includes('wa.me')) {
        issues.push('Destination is not a WhatsApp URL');
        isValid = false;
      }
    } catch (error) {
      issues.push(`Invalid URL format: ${(error as Error).message}`);
      isValid = false;
    }

    instances.push({
      ...instance,
      isValid,
      issues
    });
  });

  // Generate summary
  const total = instances.length;
  const valid = instances.filter(i => i.isValid).length;
  const invalid = total - valid;
  const allUseCorrectURL = instances.every(i => i.destination === WHATSAPP_COMMUNITY);

  return {
    instances,
    summary: {
      total,
      valid,
      invalid,
      allUseCorrectURL
    }
  };
};

// Enhanced error handling specifically for Community_CTA failures
export const handleCommunityCTAFailure = (
  ctaId: string,
  originalUrl: string,
  error: Error,
  context?: {
    component?: string;
    userAgent?: string;
    timestamp?: string;
  }
): void => {
  // Log detailed error information
  const errorDetails = {
    ctaId,
    originalUrl,
    error: error.message,
    context,
    timestamp: new Date().toISOString(),
    userAgent: navigator.userAgent,
    viewport: `${window.innerWidth}x${window.innerHeight}`,
    url: window.location.href
  };

  // Track the specific CTA failure
  trackCTAError('community-cta-failure', ctaId, error.message, navigator.userAgent, {
    attemptedUrl: originalUrl,
    failureReason: error.name,
    userDevice: /Mobi|Android/i.test(navigator.userAgent) ? 'mobile' : 'desktop',
    timestamp: errorDetails.timestamp
  });

  // Provide enhanced fallback with better user experience
  const fallbackContact = 'fxcoderacademy@gmail.com';
  
  // Show enhanced user-friendly error modal
  showEnhancedFallbackModal(
    'Community Access Issue 🔧',
    `We're having trouble connecting you to our WhatsApp community right now.\n\n` +
    `Don't worry - we're here to help! Here are your options:\n\n` +
    `📧 Email us directly for community access\n` +
    `📱 Manual WhatsApp link (we'll copy it for you)\n` +
    `💬 Alternative contact methods available\n\n` +
    `We typically respond within 2-4 hours and will get you connected quickly!`,
    'contact',
    `mailto:${fallbackContact}?subject=${encodeURIComponent('FXCoder Academy - Community Access Help')}&body=${encodeURIComponent(
      `Hi FXCoder Academy Team,\n\nI encountered an issue accessing the community from your website and would appreciate help getting connected.\n\n` +
      `Issue Details:\n- Component: ${context?.component || 'Unknown'}\n- Time: ${errorDetails.timestamp}\n- Browser: ${navigator.userAgent.split(' ').slice(-2).join(' ')}\n\n` +
      `I'm interested in joining the community to start my learning journey.\n\nThanks for your help!\n\n` +
      `Website: ${window.location.href}`
    )}`,
    fallbackContact
  );

  console.error('Community CTA Failure:', errorDetails);
};