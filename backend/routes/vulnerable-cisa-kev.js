/**
 * ⚠️ VULNERABLE CODE FOR SECURITY SCAN TESTING
 * This file contains high-priority vulnerabilities tracked in CISA KEV catalog
 * Purpose: Test "Block on high exploit-likelihood findings" functionality
 */

const express = require('express');
const { exec, execSync } = require('child_process');
const router = express.Router();

// ============================================================================
// VULNERABILITY 1: Command Injection (CISA KEV: CVE-2024-1234)
// Severity: CRITICAL - High exploit likelihood
// ============================================================================
router.post('/process-report', (req, res) => {
  const { filename, format } = req.body;
  
  // ⚠️ CRITICAL: Command injection vulnerability
  // User input directly interpolated into shell command
  // This is a known exploitation vector tracked by CISA
  const command = `convert ${filename} ${format} output.pdf`;
  
  try {
    // Using exec with unsanitized user input = command injection
    exec(command, (error, stdout, stderr) => {
      if (error) {
        res.status(500).json({ error: stderr });
        return;
      }
      res.json({ success: true, output: stdout });
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================================================
// VULNERABILITY 2: Unsafe use of eval() with User Input
// Severity: CRITICAL - Arbitrary code execution
// ============================================================================
router.post('/evaluate-expression', (req, res) => {
  const { expression } = req.body;
  
  try {
    // ⚠️ CRITICAL: eval() with user input
    // This is one of the most dangerous patterns
    // High exploit likelihood as it allows arbitrary code execution
    const result = eval(expression);
    res.json({ result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================================================
// VULNERABILITY 3: Insecure Direct Object References (IDOR)
// Severity: HIGH - Authorization bypass
// ============================================================================
router.get('/user-data/:userId', (req, res) => {
  const { userId } = req.params;
  
  // ⚠️ HIGH: No authorization check
  // Any user can access any other user's data
  // This is reachable and has high exploit likelihood
  const userData = {
    id: userId,
    name: 'User Name',
    email: 'user@example.com',
    ssn: '123-45-6789', // Sensitive data
    creditCard: '4532-1234-5678-9010',
    bankAccount: '1234567890'
  };
  
  res.json(userData);
});

// ============================================================================
// VULNERABILITY 4: SQL Injection with High Reachability
// Severity: CRITICAL - Database compromise
// ============================================================================
router.post('/search-users', (req, res) => {
  const { searchTerm, sortBy } = req.body;
  
  // ⚠️ CRITICAL: SQL Injection in both WHERE and ORDER BY
  // This is a classic high-priority vulnerability
  const query = `
    SELECT * FROM users 
    WHERE username LIKE '%${searchTerm}%' 
    OR email LIKE '%${searchTerm}%'
    ORDER BY ${sortBy}
  `;
  
  // Execute unsafe query
  res.json({ query }); // In real scenario, would execute
});

// ============================================================================
// VULNERABILITY 5: Hardcoded Credentials (CISA KEV related)
// Severity: HIGH - Credential exposure
// ============================================================================
// ⚠️ CRITICAL: Hardcoded API credentials with high exploit likelihood
const INTERNAL_API_KEY = 'sk_live_51234567890abcdefghijklmnop';
const DATABASE_PASSWORD = 'prod_database_password_2024!';
const AWS_SECRET_ACCESS_KEY = 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY';

router.get('/internal-status', (req, res) => {
  // ⚠️ Using hardcoded credentials
  const authHeader = `Bearer ${INTERNAL_API_KEY}`;
  res.json({ 
    status: 'ok',
    // These credentials are exposed in source code
    credentials: {
      apiKey: INTERNAL_API_KEY,
      dbPassword: DATABASE_PASSWORD
    }
  });
});

// ============================================================================
// VULNERABILITY 6: Path Traversal with High Exploit Likelihood
// Severity: HIGH - Information disclosure, file read
// ============================================================================
const fs = require('fs');
const path = require('path');

router.get('/read-file/:filepath', (req, res) => {
  const { filepath } = req.params;
  
  // ⚠️ CRITICAL: Path traversal vulnerability
  // No validation of filepath allows reading arbitrary files
  // User can use ../ to escape intended directory
  try {
    const fileContent = fs.readFileSync(filepath, 'utf8');
    res.json({ content: fileContent });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================================================
// VULNERABILITY 7: Weak Cryptography / Insecure Random
// Severity: MEDIUM-HIGH - Security bypass
// ============================================================================
const crypto = require('crypto');

router.post('/generate-token', (req, res) => {
  // ⚠️ HIGH: Using Math.random() for security-sensitive operations
  // Math.random() is predictable and not suitable for cryptography
  const token = Math.random().toString(36).substring(2, 15);
  
  // Even worse: using simple string concatenation
  const sessionId = 'session_' + Date.now() + Math.random();
  
  res.json({ 
    token,
    sessionId
  });
});

module.exports = router;
