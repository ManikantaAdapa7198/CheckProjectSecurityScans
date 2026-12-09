/**
 * ⚠️ VULNERABLE CODE FOR SECURITY SCAN TESTING
 * XXE and Prototype Pollution vulnerabilities
 * Purpose: Test "Block on high exploit-likelihood findings" functionality
 */

const express = require('express');
const router = express.Router();

// ============================================================================
// VULNERABILITY 1: XML External Entity (XXE) Injection
// Severity: CRITICAL - Information disclosure, SSRF
// ============================================================================
router.post('/parse-xml', (req, res) => {
  const { xmlData } = req.body;
  
  try {
    // ⚠️ CRITICAL: XXE vulnerability
    // Using default XML parser settings allows XXE attacks
    const xml2js = require('xml2js');
    
    // Dangerous: No XXE protection
    const parser = new xml2js.Parser({
      strict: false,
      resolveNamespaces: false,
      // Not disabling external entities!
    });
    
    parser.parseString(xmlData, (err, result) => {
      if (err) {
        res.status(400).json({ error: err.message });
        return;
      }
      res.json({ config: result });
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================================================
// VULNERABILITY 2: Prototype Pollution - RCE via __proto__
// Severity: CRITICAL - Arbitrary code execution
// ============================================================================
router.post('/merge-config', (req, res) => {
  const defaultConfig = {
    timeout: 5000,
    retries: 3,
    secure: true
  };
  
  const userConfig = req.body.config || {};
  
  // ⚠️ CRITICAL: Prototype pollution vulnerability
  // Recursive merge without sanitization allows __proto__ injection
  function unsafeMerge(target, source) {
    for (const key in source) {
      if (source.hasOwnProperty(key)) {
        if (typeof source[key] === 'object' && source[key] !== null && !Array.isArray(source[key])) {
          target[key] = unsafeMerge(target[key] || {}, source[key]);
        } else {
          target[key] = source[key];
        }
      }
    }
    return target;
  }
  
  // Attacker can send: {"__proto__": {"isAdmin": true}}
  // This pollutes Object.prototype for all objects
  const merged = unsafeMerge(defaultConfig, userConfig);
  
  res.json({ config: merged });
});

// ============================================================================
// VULNERABILITY 3: Unsafe Object.assign with Prototype Pollution
// Severity: HIGH - Security bypass
// ============================================================================
router.post('/update-user-settings', (req, res) => {
  const user = {
    id: 1,
    name: 'User',
    isAdmin: false
  };
  
  // ⚠️ HIGH: Object.assign doesn't prevent prototype pollution
  // Attacker can inject __proto__ or constructor.prototype
  Object.assign(user, req.body);
  
  // Now if attacker sent {"__proto__": {"isAdmin": true}},
  // all future objects will have isAdmin: true
  
  res.json({ user });
});

// ============================================================================
// VULNERABILITY 4: Function Constructor with User Input
// Severity: CRITICAL - Arbitrary code execution
// ============================================================================
router.post('/execute-template', (req, res) => {
  const { template, data } = req.body;
  
  try {
    // ⚠️ CRITICAL: Using Function constructor with user input
    // This allows arbitrary code execution
    const compiledTemplate = new Function('data', `return \`${template}\`;`);
    const result = compiledTemplate(data);
    
    res.json({ result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================================================
// VULNERABILITY 5: Insecure Deserialization with vm module
// Severity: CRITICAL - Arbitrary code execution
// ============================================================================
router.post('/run-script', (req, res) => {
  const { code } = req.body;
  
  try {
    // ⚠️ CRITICAL: Using vm module unsafely
    const vm = require('vm');
    const context = vm.createContext({});
    
    // Executing user-provided code in a context
    // Even with context, dangerous if user can access process
    vm.runInContext(code, context);
    
    res.json({ result: 'executed' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================================================
// VULNERABILITY 6: Dangerous use of JSON.parse with reviver
// Severity: MEDIUM - Can be exploited for DoS
// ============================================================================
router.post('/parse-json', (req, res) => {
  const { jsonData } = req.body;
  
  try {
    // ⚠️ MEDIUM: JSON.parse without proper validation
    // Can be used for prototype pollution via reviver function
    const data = JSON.parse(jsonData, (key, value) => {
      // Unsafe reviver function
      return value;
    });
    
    res.json({ data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
module.exports = router;


