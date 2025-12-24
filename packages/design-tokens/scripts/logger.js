const pino = require('pino');

// Create transport with pino-pretty for colored output
const transport = pino.transport({
  target: 'pino-pretty',
  options: {
    colorize: true,
    singleLine: false,
    translateTime: 'sys:standard',
    ignore: 'pid,hostname',
    messageFormat: '{levelLabel} {msg}',
    suppressFlushSyncWarning: true,
  },
});

const baseLogger = pino(
  {
    level: process.env.LOG_LEVEL || 'info',
    timestamp: pino.stdTimeFunctions.isoTime,
  },
  transport
);

/**
 * Create a child logger with operation context
 * @param {string} operation - Name of the operation (e.g., 'generate-tokens', 'generate-theme')
 * @param {object} context - Additional context fields
 * @returns {object} Child logger with operation context
 */
function createOperationLogger(operation, context = {}) {
  return baseLogger.child({
    operation,
    traceId: process.env.TRACE_ID || `trace-${Date.now()}`,
    ...context,
  });
}

// Export main logger with helper methods
baseLogger.createOperationLogger = createOperationLogger;

module.exports = baseLogger;
