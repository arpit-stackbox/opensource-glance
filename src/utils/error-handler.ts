/**
 * Error handling utilities
 * Requirements: TR-09, TR-10, TR-11, TR-12 - Error handling and user-friendly messages
 */

export interface ErrorInfo {
  type: 'network' | 'api' | 'validation' | 'unknown';
  message: string;
  originalError?: Error;
  timestamp: Date;
  userMessage: string;
  canRetry: boolean;
}

/**
 * Create structured error information
 */
export function createErrorInfo(error: any, context?: string): ErrorInfo {
  const timestamp = new Date();
  
  // Network errors
  if (error?.code === 'ENOTFOUND' || error?.code === 'NETWORK_ERROR' || error?.message?.includes('fetch')) {
    return {
      type: 'network',
      message: `Network error${context ? ` in ${context}` : ''}: ${error.message}`,
      originalError: error,
      timestamp,
      userMessage: 'Unable to connect to GitHub. Please check your internet connection and try again.',
      canRetry: true
    };
  }
  
  // GitHub API specific errors
  if (error?.response?.status) {
    const status = error.response.status;
    
    switch (status) {
      case 403:
        return {
          type: 'api',
          message: 'GitHub API rate limit exceeded',
          originalError: error,
          timestamp,
          userMessage: 'Too many requests to GitHub. Please wait a few minutes before trying again.',
          canRetry: true
        };
        
      case 404:
        return {
          type: 'api',
          message: 'GitHub API endpoint not found',
          originalError: error,
          timestamp,
          userMessage: 'The requested resource was not found. This might be a temporary issue.',
          canRetry: true
        };
        
      case 422:
        return {
          type: 'validation',
          message: 'Invalid search query or parameters',
          originalError: error,
          timestamp,
          userMessage: 'Invalid search criteria. Please try different filters.',
          canRetry: false
        };
        
      case 500:
      case 502:
      case 503:
        return {
          type: 'api',
          message: `GitHub API server error (${status})`,
          originalError: error,
          timestamp,
          userMessage: 'GitHub is experiencing issues. Please try again in a few minutes.',
          canRetry: true
        };
        
      default:
        return {
          type: 'api',
          message: `GitHub API error (${status}): ${error.response.statusText}`,
          originalError: error,
          timestamp,
          userMessage: 'An unexpected error occurred. Please try again.',
          canRetry: true
        };
    }
  }
  
  // Validation errors
  if (error?.message?.includes('validation') || error?.message?.includes('invalid')) {
    return {
      type: 'validation',
      message: error.message,
      originalError: error,
      timestamp,
      userMessage: 'Please check your input and try again.',
      canRetry: false
    };
  }
  
  // Generic errors
  return {
    type: 'unknown',
    message: error?.message || 'Unknown error occurred',
    originalError: error,
    timestamp,
    userMessage: 'An unexpected error occurred. Please try again.',
    canRetry: true
  };
}

/**
 * Log error with structured information
 */
export function logError(errorInfo: ErrorInfo, additionalContext?: Record<string, any>): void {
  const logData = {
    timestamp: errorInfo.timestamp.toISOString(),
    type: errorInfo.type,
    message: errorInfo.message,
    canRetry: errorInfo.canRetry,
    context: additionalContext,
    stack: errorInfo.originalError?.stack
  };
  
  console.error('🚨 Application Error:', logData);
  
  // In production, you could send this to an error tracking service
  // like Sentry, LogRocket, or your own analytics endpoint
}

/**
 * Retry mechanism with exponential backoff
 */
export class RetryHandler {
  private maxRetries: number;
  private baseDelay: number;
  private maxDelay: number;
  
  constructor(maxRetries = 3, baseDelay = 1000, maxDelay = 10000) {
    this.maxRetries = maxRetries;
    this.baseDelay = baseDelay;
    this.maxDelay = maxDelay;
  }
  
  async execute<T>(
    operation: () => Promise<T>,
    shouldRetry?: (error: any) => boolean
  ): Promise<T> {
    let lastError: any;
    
    for (let attempt = 0; attempt <= this.maxRetries; attempt++) {
      try {
        return await operation();
      } catch (error) {
        lastError = error;
        
        // Don't retry on last attempt
        if (attempt === this.maxRetries) {
          break;
        }
        
        // Check if we should retry this error
        if (shouldRetry && !shouldRetry(error)) {
          break;
        }
        
        // Default retry logic - don't retry validation errors
        const errorInfo = createErrorInfo(error);
        if (!errorInfo.canRetry) {
          break;
        }
        
        // Calculate delay with exponential backoff
        const delay = Math.min(
          this.baseDelay * Math.pow(2, attempt),
          this.maxDelay
        );
        
        console.warn(`⏳ Retrying operation in ${delay}ms (attempt ${attempt + 1}/${this.maxRetries + 1})`);
        
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
    
    throw lastError;
  }
}

/**
 * Default retry handler instance
 */
export const defaultRetryHandler = new RetryHandler();

/**
 * Handle async operation with error handling and retry
 */
export async function handleAsyncOperation<T>(
  operation: () => Promise<T>,
  context?: string,
  retryHandler = defaultRetryHandler
): Promise<{ data?: T; error?: ErrorInfo }> {
  try {
    const data = await retryHandler.execute(operation);
    return { data };
  } catch (error) {
    const errorInfo = createErrorInfo(error, context);
    logError(errorInfo, { context });
    return { error: errorInfo };
  }
}
