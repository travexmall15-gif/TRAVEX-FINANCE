/**
 * Q360 AI V2 — Splash Controller
 * Manages splash screen display and transition
 * 
 * Batch: 2
 * Status: Production Ready
 */

const SplashController = {
  SPLASH_DURATION: 1200, // ms
  TRANSITION_DURATION: 300, // ms
  
  elements: {
    container: null,
    progressBar: null
  },
  
  /**
   * Initialize splash controller
   */
  init() {
    this.elements.container = document.querySelector('.splash-container');
    this.elements.progressBar = document.querySelector('.splash-progress-bar');
    
    if (!this.elements.container) {
      console.warn('Splash container not found');
      return;
    }
    
    // Start splash sequence
    this.show();
  },
  
  /**
   * Show splash screen
   */
  show() {
    if (!this.elements.container) return;
    
    this.elements.container.classList.remove('hidden', 'exiting');
    
    // Reset progress bar animation
    if (this.elements.progressBar) {
      this.elements.progressBar.style.animation = 'none';
      this.elements.progressBar.offsetHeight; // Trigger reflow
      this.elements.progressBar.style.animation = '';
    }
    
    // Auto-hide after duration
    setTimeout(() => this.hide(), this.SPLASH_DURATION);
  },
  
  /**
   * Hide splash screen with transition
   */
  hide() {
    if (!this.elements.container) return;
    
    this.elements.container.classList.add('exiting');
    
    // Remove from DOM after transition
    setTimeout(() => {
      this.elements.container.classList.add('hidden');
      this.elements.container.style.display = 'none';
      
      // Dispatch event for workspace to initialize
      window.dispatchEvent(new CustomEvent('splashcomplete'));
    }, this.TRANSITION_DURATION);
  },
  
  /**
   * Force hide immediately
   */
  forceHide() {
    if (!this.elements.container) return;
    
    this.elements.container.classList.add('hidden');
    this.elements.container.style.display = 'none';
    window.dispatchEvent(new CustomEvent('splashcomplete'));
  }
};

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => SplashController.init());
} else {
  SplashController.init();
}
