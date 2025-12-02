<!-- Add this JavaScript function to handle skip link behavior -->
<script>
    // ... existing JavaScript code ...
    
    // Handle skip link focus
    document.getElementById('skip-link').addEventListener('click', function() {
        const mainContent = document.getElementById('main-content');
        mainContent.setAttribute('tabindex', '-1');
        mainContent.focus();
        
        // Add temporary focus style
        mainContent.style.outline = '2px solid var(--secondary)';
        mainContent.style.outlineOffset = '10px';
        setTimeout(() => {
            mainContent.style.outline = '';
            mainContent.style.outlineOffset = '';
        }, 2000);
    });
    
    // Enhanced keyboard navigation for modals
    document.addEventListener('keydown', function(e) {
        // Close modal on Escape key
        if (e.key === 'Escape') {
            const openModals = document.querySelectorAll('.modal[style*="display: flex"]');
            if (openModals.length > 0) {
                closeModal(openModals[0].id);
            }
        }
        
        // Trap focus within modal when open
        const openModal = document.querySelector('.modal[style*="display: flex"]');
        if (openModal && e.key === 'Tab') {
            const focusableElements = openModal.querySelectorAll(
                'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
            );
            const firstElement = focusableElements[0];
            const lastElement = focusableElements[focusableElements.length - 1];
            
            if (e.shiftKey) {
                if (document.activeElement === firstElement) {
                    lastElement.focus();
                    e.preventDefault();
                }
            } else {
                if (document.activeElement === lastElement) {
                    firstElement.focus();
                    e.preventDefault();
                }
            }
        }
    });
    
    // Ensure all interactive elements are keyboard accessible
    document.querySelectorAll('.header-action, .marketplace-badge, .stat-card').forEach(element => {
        element.setAttribute('tabindex', '0');
        element.setAttribute('role', 'button');
        
        element.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
    
    // ... rest of existing JavaScript ...
</script>