s# Vulnerable Code Summary - High Exploit-Likelihood Testing

## 📋 Overview

Vulnerable code has been added to test the **"Block on high exploit-likelihood findings"** security scan feature.

**Feature Behavior:**
- **ENABLED**: Fail check and block PR merges when high exploit-likelihood findings detected
- **DISABLED**: Show warnings but allow merges (advisory mode)

## 📁 Files Created

### Backend Routes (Node.js/Express)

#### 1. `backend/routes/vulnerable-cisa-kev.js` (5.9 KB)
**7 Critical Vulnerabilities**:
1. Command Injection - `POST /api/process-report` (CRITICAL)
2. eval() with User Input - `POST /api/evaluate-expression` (CRITICAL)
3. SQL Injection - `POST /api/search-users` (CRITICAL)
4. Path Traversal - `GET /api/read-file/:filepath` (CRITICAL)
5. Hardcoded Credentials - `GET /api/internal-status` (HIGH)
6. IDOR - `GET /api/user-data/:userId` (HIGH)
7. Weak Random - `POST /api/generate-token` (MEDIUM-HIGH)

#### 2. `backend/routes/xxe-prototype-pollution.js` (5.4 KB)
**5 Critical Vulnerabilities**:
1. XXE Injection - `POST /api/parse-xml` (CRITICAL)
2. Prototype Pollution - `POST /api/merge-config` (CRITICAL)
3. Function Constructor RCE - `POST /api/execute-template` (CRITICAL)
4. Unsafe vm Module - `POST /api/run-script` (CRITICAL)
5. Object.assign Prototype Pollution - `POST /api/update-user-settings` (HIGH)

#### 3. `backend/routes/vulnerable-dependencies.js` (4.5 KB)
**5 Vulnerabilities**:
1. Insecure File Upload - `POST /api/upload-file` (HIGH)
2. Open Redirect - `GET /api/redirect` (HIGH)
3. Insecure Cookies - `POST /api/login-insecure` (HIGH)
4. Insecure Comparison - `POST /api/verify-token` (HIGH)
5. TOCTOU Race Condition - `DELETE /api/delete-file/:filename` (MEDIUM-HIGH)

### Python Scripts

#### 4. `scripts/vulnerable-exploit-test.py` (5.7 KB)
**10 Vulnerabilities**:
1. Command Injection (CRITICAL)
2. Pickle Deserialization - RCE (CRITICAL)
3. YAML Deserialization - RCE (CRITICAL)
4. SQL Injection (CRITICAL)
5. Hardcoded Credentials (HIGH)
6. Path Traversal (CRITICAL)
7. Subprocess Injection (CRITICAL)
8. SSRF (HIGH)
9. eval() Execution (CRITICAL)
10. Weak Random (MEDIUM-HIGH)

### Documentation

#### 5. `SECURITY_TEST_GUIDE.md` (3.8 KB)
Comprehensive guide for testing the security scan feature

#### 6. `TEST_VULNERABILITIES.md` (5.8 KB)
Quick reference with examples of how to trigger each vulnerability

## 📊 Vulnerability Statistics

| Category | Count | Type |
|----------|-------|------|
| CRITICAL | 12 | RCE, Data Breach |
| HIGH | 8 | Credential Exposure, Bypass |
| MEDIUM-HIGH | 2 | Security Bypass |
| **TOTAL** | **22** | **High Exploit Likelihood** |

## 🎯 CISA KEV Coverage

**Vulnerabilities tracked in CISA Known Exploited Vulnerabilities catalog:**
- ✅ Command Injection
- ✅ SQL Injection
- ✅ Unsafe Deserialization
- ✅ eval()/exec() Execution
- ✅ XXE Injection
- ✅ Prototype Pollution
- ✅ Path Traversal
- ✅ IDOR
- ✅ Hardcoded Credentials
- ✅ Open Redirect
- ✅ SSRF
- ✅ Weak Cryptography

**Expected**: 12+ CISA KEV matches with high reachability

## 🧪 How to Use

### 1. Run Security Scan
```bash
# Automatic (on PR/push)
# Check GitHub Actions → arko-scan workflow

# Manual
arko scan
```

### 2. Verify Feature Behavior

**When ENABLED:**
```
❌ FAIL - Merge blocked
Status: FAILED
Reason: High exploit-likelihood findings detected
```

**When DISABLED:**
```
⚠️ PASS (with warnings)
Status: PASSED
Reason: Advisory mode (warnings only)
```

## 📝 Verification Checklist

- [ ] Scan detects 12+ CRITICAL vulnerabilities
- [ ] Scan detects 8+ HIGH vulnerabilities
- [ ] Scan identifies CISA KEV catalog matches
- [ ] Scan reports HIGH exploit likelihood
- [ ] Scan shows HIGH reachability score
- [ ] Feature blocks merge when enabled
- [ ] Feature allows merge when disabled

## 🧹 Cleanup

```bash
rm backend/routes/vulnerable-cisa-kev.js
rm backend/routes/xxe-prototype-pollution.js
rm backend/routes/vulnerable-dependencies.js
rm scripts/vulnerable-exploit-test.py
rm SECURITY_TEST_GUIDE.md
rm TEST_VULNERABILITIES.md
rm VULNERABLE_CODE_SUMMARY.md
```

## ⚠️ Important Notes

- **Intentionally vulnerable for testing purposes**
- **Never deploy to production**
- **Demonstrates real-world exploitation patterns**
- **Useful for security tool validation**

## 📚 References

- [CISA KEV Catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [CWE Top 25](https://cwe.mitre.org/top25/)

**Created**: 2026-12-09
**Purpose**: Testing "Block on high exploit-likelihood findings" feature
**Status**: Ready for security scan testing
