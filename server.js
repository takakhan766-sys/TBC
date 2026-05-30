/**
 * Hostinger Production Runner Entrypoint
 * This file serves as the main application entrypoint for Hostinger Nodejs Panel.
 */

// Set environment to production
process.env.NODE_ENV = 'production';

// Launch the compiled bundle
import './dist/server.cjs';
