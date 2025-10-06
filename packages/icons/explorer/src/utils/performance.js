/**
 * Performance Utilities - Handle loading states and optimizations
 */
export class Performance {
    /**
     * Check if user is near bottom of page for infinite scroll
     */
    static isNearBottom(threshold = 200) {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;
        
        return scrollTop + windowHeight >= documentHeight - threshold;
    }

    /**
     * Debounce function execution
     */
    static debounce(func, wait, immediate = false) {
        let timeout;
        
        return function executedFunction(...args) {
            const later = () => {
                timeout = null;
                if (!immediate) func(...args);
            };
            
            const callNow = immediate && !timeout;
            
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
            
            if (callNow) func(...args);
        };
    }

    /**
     * Throttle function execution
     */
    static throttle(func, limit) {
        let inThrottle;
        
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    /**
     * Create a delay for smooth UI updates
     */
    static delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    /**
     * Batch process items to prevent UI blocking
     */
    static async processBatch(items, processor, batchSize = 50, delayBetweenBatches = 10) {
        const results = [];
        
        for (let i = 0; i < items.length; i += batchSize) {
            const batch = items.slice(i, i + batchSize);
            const batchResults = await Promise.all(
                batch.map(item => processor(item))
            );
            
            results.push(...batchResults);
            
            // Add small delay to prevent UI blocking
            if (i + batchSize < items.length && delayBetweenBatches > 0) {
                await this.delay(delayBetweenBatches);
            }
        }
        
        return results;
    }

    /**
     * Optimize scroll performance with RAF
     */
    static createScrollHandler(handler) {
        let isRunning = false;
        
        return () => {
            if (isRunning) return;
            
            isRunning = true;
            requestAnimationFrame(() => {
                handler();
                isRunning = false;
            });
        };
    }

    /**
     * Intersection Observer for lazy loading
     */
    static createIntersectionObserver(callback, options = {}) {
        const defaultOptions = {
            root: null,
            rootMargin: '50px',
            threshold: 0.1,
            ...options
        };

        if (!window.IntersectionObserver) {
            // Fallback for browsers without IntersectionObserver
            return {
                observe: () => {},
                unobserve: () => {},
                disconnect: () => {}
            };
        }

        return new IntersectionObserver(callback, defaultOptions);
    }

    /**
     * Measure performance of operations
     */
    static measure(name, operation) {
        const start = performance.now();
        
        const result = operation();
        
        if (result && typeof result.then === 'function') {
            // Handle async operations
            return result.then(value => {
                const end = performance.now();
                console.log(`${name} took ${end - start} milliseconds`);
                return value;
            });
        } else {
            // Handle sync operations
            const end = performance.now();
            console.log(`${name} took ${end - start} milliseconds`);
            return result;
        }
    }

    /**
     * Create a loading state manager
     */
    static createLoadingManager() {
        const loadingStates = new Map();
        
        return {
            setLoading(key, isLoading) {
                loadingStates.set(key, isLoading);
                return this.isAnyLoading();
            },
            
            isLoading(key) {
                return loadingStates.get(key) || false;
            },
            
            isAnyLoading() {
                return Array.from(loadingStates.values()).some(Boolean);
            },
            
            clear() {
                loadingStates.clear();
            }
        };
    }

    /**
     * Memory-efficient array chunking
     */
    static chunkArray(array, chunkSize) {
        const chunks = [];
        for (let i = 0; i < array.length; i += chunkSize) {
            chunks.push(array.slice(i, i + chunkSize));
        }
        return chunks;
    }

    /**
     * Check if device has limited resources
     */
    static isLowEndDevice() {
        // Basic heuristics for low-end device detection
        const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
        const hardwareConcurrency = navigator.hardwareConcurrency || 2;
        const deviceMemory = navigator.deviceMemory || 2;
        
        return (
            hardwareConcurrency <= 2 ||
            deviceMemory <= 2 ||
            (connection && connection.saveData) ||
            (connection && ['slow-2g', '2g'].includes(connection.effectiveType))
        );
    }
}