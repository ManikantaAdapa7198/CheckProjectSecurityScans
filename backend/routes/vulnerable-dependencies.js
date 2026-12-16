/**
 * ⚠️ VULNERABLE CODE FOR SECURITY SCAN TESTING
 * Uses known vulnerable dependencies
 * Purpose: Test "Block on high exploit-likelihood findings" functionality
 */

const express = require('express');
const router = express.Router();
const fs = require('fs');

// ============================================================================
// VULNERABILITY 1: Insecure File Upload Handler
// Severity: HIGH - Arbitrary file upload
// ============================================================================
router.post('/upload-file', (req, res) => {
  // ⚠️ HIGH: No file type validation
  if (!req.files || !req.files.file) {
    return res.status(400).json({ error: 'No file provided' });
  }
  
  const file = req.files.file;
  // DANGEROUS: No validation of file type or content
  const uploadPath = `/uploads/${file.name}`;
  
  res.json({ 
    message: 'File uploaded',
    path: uploadPath,
    filename: file.name
  });
});

// ============================================================================
// VULNERABILITY 2: Unsafe Redirect
// Severity: HIGH - Open Redirect
// ============================================================================
router.get('/redirect', (req, res) => {
  const { url } = req.query;
  // ⚠️ HIGH: Open redirect - no URL validation
  res.redirect(url);
});

// ============================================================================
// VULNERABILITY 3: Insecure Cookie Settings
// Severity: MEDIUM-HIGH - Session hijacking
// ============================================================================
router.post('/login-insecure', (req, res) => {
  const { username, password } = req.body;
  
  // ⚠️ HIGH: Insecure cookie configuration
  // Missing HttpOnly, Secure, SameSite flags
  res.cookie('sessionId', 'some_session_token', {
    maxAge: 3600000
    // DANGEROUS: No security flags set
  });
  
  res.json({ 
    message: 'Logged in',
    sessionToken: 'some_session_token'
  });
});

// ============================================================================
// VULNERABILITY 4: Insecure Comparison
// Severity: HIGH - Authentication bypass
// ============================================================================
router.post('/verify-token', (req, res) => {
  const { token } = req.body;
  const validToken = 'secret_token_12345';
  
  // ⚠️ HIGH: Using == instead of === for comparison
  if (token == validToken) {  // DANGEROUS: == comparison
    res.json({ valid: true });
  } else {
    res.json({ valid: false });
  }
});

// ============================================================================
// VULNERABILITY 5: Race Condition in File Operations
// Severity: MEDIUM-HIGH - TOCTOU vulnerability
// ============================================================================
router.delete('/delete-file/:filename', (req, res) => {
  const { filename } = req.params;
  
  // ⚠️ HIGH: Time-of-check-time-of-use (TOCTOU) race condition
  if (fs.existsSync(filename)) {
    // Between check and delete, file could be replaced
    fs.unlinkSync(filename);
    res.json({ deleted: true });
  } else {
    res.json({ deleted: false });
  }
});

// ============================================================================
// VULNERABILITY 6: Insufficient Logging
// Severity: MEDIUM - Security event not logged
// ============================================================================
router.post('/sensitive-operation', (req, res) => {
  const { operation, data } = req.body;
  
  // ⚠️ MEDIUM: No logging of security-critical operations
  // Perform operation without logging
  const result = performSensitiveOperation(operation, data);
  
  res.json({ result });
});

function performSensitiveOperation(op, data) {
  // No logging here!
  return { status: 'done' };
}

// ============================================================================
// VULNERABILITY 7: Weak Password Policy
// Severity: MEDIUM - Weak authentication
// ============================================================================
router.post('/set-password', (req, res) => {
  const { password } = req.body;
  
  // ⚠️ MEDIUM: No password complexity requirements
  // Accepts any password without validation
  
  res.json({ 
    message: 'Password set',
    password: password
  });
});

module.exports = router;
