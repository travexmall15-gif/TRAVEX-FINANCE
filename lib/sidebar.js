/**
 * Q360 AI V2 — Sidebar Controller
 * Handles desktop sidebar collapse/expand/resize with persistence
 * 
 * Batch: 2
 * Status: Production Ready
 */

const SidebarController = {
  STORAGE_KEY_WIDTH: 'q360_sidebar_width',
  STORAGE_KEY_STATE: 'q360_sidebar_state',
  
  MIN_WIDTH: 180,
  MAX_WIDTH: 320,
  COLLAPSED_WIDTH: 64,
  NORMAL_WIDTH: 240,
  
  elements: {
    sidebar: null,
    resizeHandle: null,
    collapseToggle: null
  },
  
  state: {
    isCollapsed: false,
    currentWidth: 240,
    isResizing: false
  },
  
  /**
   * Initialize sidebar controller
   */
  init() {
    this.elements.sidebar = document.querySelector('.app-sidebar');
    this.elements.resizeHandle = document.querySelector('.sidebar-resize-handle');
    this.elements.collapseToggle = document.querySelector('.sidebar-collapse-toggle');
    
    if (!this.elements.sidebar) {
      console.warn('Sidebar not found');
      return;
    }
    
    // Restore saved state
    this.restoreState();
    
    // Setup event listeners
    this.setupListeners();
  },
  
  /**
   * Restore saved sidebar preferences
   */
  restoreState() {
    try {
      const savedWidth = localStorage.getItem(this.STORAGE_KEY_WIDTH);
      const savedState = localStorage.getItem(this.STORAGE_KEY_STATE);
      
      if (savedState === 'collapsed') {
        this.collapse();
      } else if (savedWidth) {
        const width = parseInt(savedWidth, 10);
        if (width >= this.MIN_WIDTH && width <= this.MAX_WIDTH) {
          this.setWidth(width, false);
        }
      }
    } catch (e) {
      // localStorage not available
    }
  },
  
  /**
   * Save sidebar preferences
   */
  saveState() {
    try {
      localStorage.setItem(this.STORAGE_KEY_WIDTH, String(this.state.currentWidth));
      localStorage.setItem(this.STORAGE_KEY_STATE, this.state.isCollapsed ? 'collapsed' : 'normal');
    } catch (e) {
      // localStorage not available
    }
  },
  
  /**
   * Set sidebar width
   */
  setWidth(width, save = true) {
    if (this.state.isCollapsed) return;
    
    this.state.currentWidth = Math.max(this.MIN_WIDTH, Math.min(this.MAX_WIDTH, width));
    this.elements.sidebar.style.width = `${this.state.currentWidth}px`;
    
    if (save) {
      this.saveState();
    }
  },
  
  /**
   * Collapse sidebar
   */
  collapse() {
    this.state.isCollapsed = true;
    this.elements.sidebar.classList.add('collapsed');
    this.elements.sidebar.style.width = `${this.COLLAPSED_WIDTH}px`;
    this.saveState();
  },
  
  /**
   * Expand sidebar
   */
  expand() {
    this.state.isCollapsed = false;
    this.elements.sidebar.classList.remove('collapsed');
    this.elements.sidebar.style.width = `${this.state.currentWidth}px`;
    this.saveState();
  },
  
  /**
   * Toggle collapsed state
   */
  toggleCollapse() {
    if (this.state.isCollapsed) {
      this.expand();
    } else {
      this.collapse();
    }
  },
  
  /**
   * Setup event listeners
   */
  setupListeners() {
    // Collapse toggle
    if (this.elements.collapseToggle) {
      this.elements.collapseToggle.addEventListener('click', () => this.toggleCollapse());
    }
    
    // Resize handle
    if (this.elements.resizeHandle) {
      this.elements.resizeHandle.addEventListener('mousedown', (e) => this.startResize(e));
    }
    
    // Global mouse events for resize
    document.addEventListener('mousemove', (e) => this.onMouseMove(e));
    document.addEventListener('mouseup', () => this.stopResize());
    
    // Mobile menu toggle
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    if (mobileToggle) {
      mobileToggle.addEventListener('click', () => this.openMobile());
    }
    
    // Close mobile drawer on overlay click
    const overlay = document.querySelector('.mobile-drawer-overlay');
    if (overlay) {
      overlay.addEventListener('click', () => this.closeMobile());
    }
    
    // Close on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.closeMobile();
      }
    });
  },
  
  /**
   * Start resize interaction
   */
  startResize(e) {
    e.preventDefault();
    this.state.isResizing = true;
    this.elements.resizeHandle.classList.add('resizing');
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
  },
  
  /**
   * Handle mouse move during resize
   */
  onMouseMove(e) {
    if (!this.state.isResizing) return;
    
    const newWidth = e.clientX;
    this.setWidth(newWidth);
  },
  
  /**
   * Stop resize interaction
   */
  stopResize() {
    this.state.isResizing = false;
    this.elements.resizeHandle.classList.remove('resizing');
    document.body.style.cursor = '';
    document.body.style.userSelect = '';
    this.saveState();
  },
  
  /**
   * Open mobile drawer
   */
  openMobile() {
    const sidebar = document.querySelector('.app-sidebar');
    if (sidebar) {
      sidebar.classList.add('mobile-open');
    }
    
    const overlay = document.querySelector('.mobile-drawer-overlay');
    if (overlay) {
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  },
  
  /**
   * Close mobile drawer
   */
  closeMobile() {
    const sidebar = document.querySelector('.app-sidebar');
    if (sidebar) {
      sidebar.classList.remove('mobile-open');
    }
    
    const overlay = document.querySelector('.mobile-drawer-overlay');
    if (overlay) {
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    }
  }
};

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => SidebarController.init());
} else {
  SidebarController.init();
}
