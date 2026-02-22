/**
 * Centralized error handler for Sanity API calls
 * Logs errors and returns null or empty array based on context
 */
export const handleSanityError = (error: unknown, context: string) => {
  console.error(`[Sanity Error - ${context}]:`, error);
  
  // You can add more sophisticated error handling here:
  // - Send to error tracking service (Sentry, LogRocket, etc.)
  // - Show user-friendly toast notifications
  // - Return specific error types
  
  return null;
};

/**
 * Get user-friendly error message
 */
export const getErrorMessage = (error: unknown): string => {
  if (error instanceof Error) return error.message;
  if (typeof error === 'string') return error;
  return 'An unexpected error occurred while loading content';
};
