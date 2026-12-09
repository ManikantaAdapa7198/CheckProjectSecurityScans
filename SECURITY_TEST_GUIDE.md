# Security Scan Testing Guide - Block on High Exploit-Likelihood Findings

## Overview

This guide explains the vulnerable code added to test the **"Block on high exploit-likelihood findings"** feature.

**Feature Behavior:**
- **On**: Fail the check and block the merge when high exploit-likelihood findings are detected
- **Off**: Advisory mode (warning only)

## Vulnerable Code Files Added

### 1. `backend/routes/vulnerable-cisa-kev.js`
Critical vulnerabilities tracked in CISA KEV catalog:
- Command Injection (POST `/api/process-report`)
- eval() with User Input (POST `/api/evaluate-expression`)
- SQL Injection (POST `/api/search-users`)
- Path Traversal (GET `/api/read-file/:filepath`)
- Hardcoded Credentials (GET `/api/internal-status`)
- IDOR - Insecure Direct Object Reference (GET `/api/user-data/:userId`)
- Weak Random Generation (POST `/api/generate-token`)

### 2. `backend/routes/xxe-prototype-pollution.js`
XXE and Prototype Pollution vulnerabilities:
- XXE Injection (POST `/api/parse-xml`)
- Prototype Pollution (POST `/api/merge-config`)
- Function Constructor RCE (POST `/api/execute-template`)
- Unsafe vm Module (POST `/api/run-script`)
- Object.assign Prototype Pollution (POST `/api/update-user-settings`)

### 3. `backend/routes/vulnerable-dependencies.js`
Additional high-priority vulnerabilities:
- Insecure File Upload (POST `/api/upload-file`)
- Open Redirect (GET `/api/redirect`)
- Insecure Cookies (POST `/api/login-insecure`)
- Insecure Comparison (POST `/api/verify-token`)
- TOCTOU Race Condition (DELETE `/api/delete-file/:filename`)

### 4. `scripts/vulnerable-exploit-test.py`
Python-specific vulnerabilities:
- Command Injection via os.system()
- Pickle Deserialization (RCE)
- YAML Deserialization (RCE)
- SQL Injection
- Hardcoded Credentials
- Path Traversal
- Subprocess Injection
- SSRF (Server-Side Request Forgery)
- eval() Execution
- Weak Random Generation

## Expected Scan Results

**Vulnerabilities Found:**
- 12+ CRITICAL findings
- 8+ HIGH priority findings
- Multiple CISA KEV catalog matches (actively exploited)
- High reachability score (vulnerable code is accessible)

## Testing the Feature

### Run Security Scan
```bash
# Manual scan
arko scan

# Or check GitHub Actions → arko-scan workflow
```

### Expected Behavior

**When Feature is ON:**
- ❌ Scan FAILS
- 🚫 PR BLOCKED from merging
- Status: FAILED

**When Feature is OFF:**
- ⚠️ Shows WARNINGS
- ✅ PR ALLOWED to merge (advisory)
- Status: PASSED (with warnings)

## Vulnerability Summary

| Vulnerability | Severity | CISA KEV | Type |
|---|---|---|---|
| Command Injection | CRITICAL | Yes | RCE |
| SQL Injection | CRITICAL | Yes | Data Breach |
| Pickle/YAML Deserialization | CRITICAL | Yes | RCE |
| eval() Execution | CRITICAL | Yes | RCE |
| XXE Injection | CRITICAL | Yes | SSRF/Info Disclosure |
| Prototype Pollution | CRITICAL | Yes | RCE/Bypass |
| Path Traversal | CRITICAL | Yes | File Access |
| Hardcoded Credentials | HIGH | Yes | Credential Exposure |
| IDOR | HIGH | Yes | Unauthorized Access |
| Open Redirect | HIGH | Yes | Phishing |
| Insecure Cookies | HIGH | Yes | Session Hijacking |
| SSRF | HIGH | Yes | Internal Access |
| Weak Random | MEDIUM-HIGH | Yes | Security Bypass |

## Cleanup

To remove test files:
```bash
rm backend/routes/vulnerable-cisa-kev.js
rm backend/routes/xxe-prototype-pollution.js
rm backend/routes/vulnerable-dependencies.js
rm scripts/vulnerable-exploit-test.py
rm SECURITY_TEST_GUIDE.md
```

## References

- [CISA Known Exploited Vulnerabilities](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [CWE Top 25](https://cwe.mitre.org/top25/)
