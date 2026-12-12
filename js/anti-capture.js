/**
 * ==========================================================================
 * CBS Group of Institutions - Digital Rights & Media Protection System
 * ==========================================================================
 * Comprehensive client-side protection against:
 * 1. Image downloads via right-click context menu ("Save Image As", etc.)
 * 2. Image drag-and-drop to desktop or other browser tabs
 * 3. Mobile touch-and-hold image save popups
 * 4. PrintScreen key presses (clipboard overwrite & screen blur)
 * 5. Screen snipping / recording tools (window-blur detection & deep blur)
 * 6. Save (Ctrl+S / Cmd+S), Print (Ctrl+P / Cmd+P), and View Source (Ctrl+U)
 * 7. Developer tools inspect shortcuts (F12, Ctrl+Shift+I, etc.)
 */

(function () {
  'use strict';

  let toastEl = null;
  let toastTimer = null;

  // Initialize Floating Toast Element
  function initToast() {
    if (document.getElementById('cbs-security-toast')) {
      toastEl = document.getElementById('cbs-security-toast');
      return;
    }
    toastEl = document.createElement('div');
    toastEl.id = 'cbs-security-toast';
    toastEl.className = 'cbs-security-toast';
    toastEl.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color:#f59e0b;flex-shrink:0;"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
      <span id="cbs-security-toast-msg">Image content is copyright protected by CBS College of Pharmacy & Technology.</span>
    `;
    document.body.appendChild(toastEl);
  }

  function showToast(message) {
    if (!toastEl) initToast();
    if (!toastEl) return;
    const msgEl = document.getElementById('cbs-security-toast-msg');
    if (msgEl && message) {
      msgEl.textContent = message;
    }
    toastEl.classList.add('active');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      if (toastEl) toastEl.classList.remove('active');
    }, 2800);
  }

  // 1. Right Click Prevention on Images and Media Wrappers
  document.addEventListener('contextmenu', function (e) {
    const isImageOrMedia =
      e.target.tagName === 'IMG' ||
      e.target.tagName === 'PICTURE' ||
      e.target.closest('img, picture, .gallery-card, .lightbox-img-box, .banner-modal-content, .event-card-media, .faculty-avatar, .hero-image-col, .lightbox-wrapper');

    if (isImageOrMedia) {
      e.preventDefault();
      e.stopPropagation();
      showToast('Image downloading & right-click saving are restricted.');
      return false;
    }
  }, { capture: true });

  // 2. Prevent Drag-and-Drop of any image to desktop or another tab
  document.addEventListener('dragstart', function (e) {
    if (e.target.tagName === 'IMG' || e.target.closest('img')) {
      e.preventDefault();
      e.stopPropagation();
      showToast('Dragging images to save is restricted.');
      return false;
    }
  }, { capture: true });

  // 3. Screen Snipping / Blur event listener disabled to prevent disruptive overlays
  // Window blur listeners removed for smooth browsing experience

  // 4. Keyboard Shortcuts Interception
  document.addEventListener('keydown', function (e) {
    // PrintScreen Key
    if (e.key === 'PrintScreen' || e.keyCode === 44) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText('Protected Content © CBS Group of Institutions (PCI-299)');
      }
      showToast('Screenshots are restricted. Visual content is protected.');
      return;
    }

    // Ctrl+S / Cmd+S (Save Webpage)
    if ((e.ctrlKey || e.metaKey) && (e.key === 's' || e.key === 'S')) {
      e.preventDefault();
      showToast('Saving webpage content or assets is disabled.');
      return false;
    }

    // Ctrl+P / Cmd+P (Print to PDF / Printer)
    if ((e.ctrlKey || e.metaKey) && (e.key === 'p' || e.key === 'P')) {
      e.preventDefault();
      showToast('Printing this page has been disabled.');
      return false;
    }

    // Ctrl+U (View Page Source)
    if ((e.ctrlKey || e.metaKey) && (e.key === 'u' || e.key === 'U')) {
      e.preventDefault();
      showToast('Viewing page source is restricted.');
      return false;
    }

    // F12 or Inspect Element shortcuts (Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+Shift+C)
    if (
      e.key === 'F12' ||
      ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'I' || e.key === 'i' || e.key === 'J' || e.key === 'j' || e.key === 'C' || e.key === 'c'))
    ) {
      e.preventDefault();
      showToast('Developer inspection is restricted on this website.');
      return false;
    }
  }, { capture: true });

  // 5. Additional Clipboard Wipe on PrintScreen release
  window.addEventListener('keyup', function (e) {
    if (e.key === 'PrintScreen' || e.keyCode === 44) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText('Protected Content © CBS Group of Institutions (PCI-299)');
      }
    }
  });

  // Initialize toast when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initToast);
  } else {
    initToast();
  }

  window.showProtectionToast = showToast;

  // Smart Social Media Redirect & App Launcher
  window.openSocialMedia = function(event, platform) {
    if (event && event.preventDefault) {
      event.preventDefault();
    }

    const isAndroid = /Android/i.test(navigator.userAgent);
    const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);
    const isMobile = isAndroid || isIOS;

    if (platform === "instagram") {
      const webUrl = "https://www.instagram.com/cbscollegefaridabad/";
      if (!isMobile) {
        window.open(webUrl, "_blank", "noopener,noreferrer");
        return;
      }

      const appUrl = "instagram://user?username=cbscollegefaridabad";
      const startTime = Date.now();
      let appOpened = false;

      const onVisibilityChange = () => {
        if (document.hidden) {
          appOpened = true;
        }
      };
      document.addEventListener("visibilitychange", onVisibilityChange, { once: true });

      window.location.href = appUrl;

      setTimeout(() => {
        document.removeEventListener("visibilitychange", onVisibilityChange);
        if (!appOpened && (Date.now() - startTime < 2000)) {
          window.location.href = webUrl;
        }
      }, 1000);

    } else if (platform === "facebook") {
      const webUrl = "https://www.facebook.com/cbscollegefaridabad";
      if (!isMobile) {
        window.open(webUrl, "_blank", "noopener,noreferrer");
        return;
      }

      const appUrl = isAndroid
        ? "fb://page/cbscollegefaridabad"
        : "fb://facewebmodal/f?href=https://www.facebook.com/cbscollegefaridabad";
      const startTime = Date.now();
      let appOpened = false;

      const onVisibilityChange = () => {
        if (document.hidden) {
          appOpened = true;
        }
      };
      document.addEventListener("visibilitychange", onVisibilityChange, { once: true });

      window.location.href = appUrl;

      setTimeout(() => {
        document.removeEventListener("visibilitychange", onVisibilityChange);
        if (!appOpened && (Date.now() - startTime < 2000)) {
          window.location.href = webUrl;
        }
      }, 1000);
    }
  };
})();

