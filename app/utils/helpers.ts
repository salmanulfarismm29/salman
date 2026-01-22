/**
 * Utility Helpers
 * 
 * Collection of shared utility functions for the portfolio application.
 * All functions are properly typed for compile-time safety.
 */

/**
 * Throttles a function call to limit execution frequency.
 * 
 * @param func - The function to throttle
 * @param limit - Minimum time (ms) between function calls
 * @returns Throttled version of the function
 * 
 * @example
 * const throttledScroll = throttle(handleScroll, 100);
 * window.addEventListener('scroll', throttledScroll);
 */
export const throttle = <T extends (...args: any[]) => any>(
    func: T,
    limit: number
): ((...args: Parameters<T>) => void) => {
    let inThrottle: boolean;
    
    return function (this: any, ...args: Parameters<T>): void {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
};

/**
 * Formats a date to a human-readable string.
 * 
 * @param date - Date object or date string to format
 * @returns Formatted date string (e.g., "January 2024")
 * 
 * @example
 * formatDate(new Date('2024-01-15')) // "January 2024"
 * formatDate('2024-01-15') // "January 2024"
 */
export const formatDate = (date: Date | string): string => {
    return new Intl.DateTimeFormat('en-US', {
        month: 'long',
        year: 'numeric'
    }).format(new Date(date));
};

/**
 * Combines class names conditionally, filtering out falsy values.
 * 
 * @param classes - Array of class names (strings, booleans, or undefined)
 * @returns Space-separated string of truthy class names
 * 
 * @example
 * clsx('btn', isActive && 'active', undefined, 'primary') // "btn active primary"
 * clsx('container', false, 'flex') // "container flex"
 */
export const clsx = (...classes: (string | boolean | undefined)[]): string => {
    return classes.filter(Boolean).join(' ');
};
