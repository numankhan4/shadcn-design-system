/**
 * Toast Utility - Show temporary notifications
 */
export class Toast {
    static show(message, type = 'info', duration = 3000) {
        const toast = document.createElement('div');
        toast.textContent = message;
        
        const baseStyles = {
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            padding: '12px 20px',
            borderRadius: '8px',
            zIndex: '2000',
            fontSize: '14px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
            transition: 'all 0.3s ease',
            transform: 'translateY(100px)',
            opacity: '0'
        };

        const typeStyles = {
            info: {
                background: '#1e293b',
                color: 'white'
            },
            success: {
                background: '#10b981',
                color: 'white'
            },
            error: {
                background: '#ef4444',
                color: 'white'
            },
            warning: {
                background: '#f59e0b',
                color: 'white'
            }
        };

        // Apply styles
        Object.assign(toast.style, baseStyles, typeStyles[type] || typeStyles.info);
        
        document.body.appendChild(toast);
        
        // Animate in
        requestAnimationFrame(() => {
            toast.style.transform = 'translateY(0)';
            toast.style.opacity = '1';
        });
        
        // Auto remove
        setTimeout(() => {
            toast.style.transform = 'translateY(100px)';
            toast.style.opacity = '0';
            
            setTimeout(() => {
                if (document.body.contains(toast)) {
                    document.body.removeChild(toast);
                }
            }, 300);
        }, duration);
        
        return toast;
    }

    static success(message, duration) {
        return this.show(message, 'success', duration);
    }

    static error(message, duration) {
        return this.show(message, 'error', duration);
    }

    static warning(message, duration) {
        return this.show(message, 'warning', duration);
    }
}