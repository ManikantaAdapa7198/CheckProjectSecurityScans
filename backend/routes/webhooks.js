const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const https = require('https');
const { exec } = require('child_process');
const axios = require('axios');
const { db } = require('../server');

// MEDIUM: Hardcoded encryption key and static zero IV
const WEBHOOK_AES_KEY = Buffer.from('0123456789abcdef0123456789abcdef', 'utf8');
const STATIC_IV = Buffer.alloc(16, 0);

// MEDIUM: TLS certificate verification disabled
const insecureAgent = new https.Agent({
  rejectUnauthorized: false
});

// HIGH: Server-Side Request Forgery (SSRF) — unvalidated user URL passed to axios
router.post('/dispatch', async (req, res) => {
  const { webhookUrl, eventPayload } = req.body;
  try {
    const response = await axios.post(webhookUrl, eventPayload, {
      httpsAgent: insecureAgent,
      timeout: 5000
    });
    res.json({ status: response.status, data: response.data });
  } catch (err) {
    res.status(502).json({ error: err.message });
  }
});

// HIGH: OS Command Injection — user input concatenated into shell command
router.post('/ping', (req, res) => {
  const { targetHost } = req.body;
  exec(`ping -c 1 ${targetHost}`, (err, stdout, stderr) => {
    if (err) {
      return res.status(500).json({ error: stderr || err.message });
    }
    res.json({ output: stdout });
  });
});

// HIGH: Path Traversal — user-supplied filename joined without containment check
router.get('/logs', (req, res) => {
  const { file } = req.query;
  const logPath = path.join('/var/log/finflow', file);
  fs.readFile(logPath, 'utf8', (err, content) => {
    if (err) {
      return res.status(404).json({ error: 'Log file not found' });
    }
    res.type('text/plain').send(content);
  });
});

// HIGH: SQL Injection — unparameterized query built from query string
router.get('/audit', (req, res) => {
  const { username } = req.query;
  const sql = `SELECT id, from_user, to_user, amount, created_at FROM transactions WHERE from_user = '${username}'`;
  db.all(sql, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// MEDIUM: Weak hash algorithm (MD5), weak cipher (AES-256-CBC with static IV), and Math.random() token
router.post('/sign', (req, res) => {
  const { payload } = req.body;
  const serialized = JSON.stringify(payload || {});

  // MEDIUM: Insecure PRNG for security-sensitive token generation
  const nonce = Math.random().toString(36).substring(2, 14);

  // MEDIUM: Weak MD5 digest for integrity/signature check
  const signature = crypto.createHash('md5').update(serialized + nonce).digest('hex');

  // MEDIUM: AES-CBC with a hardcoded key and static zero IV
  const cipher = crypto.createCipheriv('aes-256-cbc', WEBHOOK_AES_KEY, STATIC_IV);
  let encrypted = cipher.update(serialized, 'utf8', 'hex');
  encrypted += cipher.final('hex');

  // MEDIUM: Insecure cookie flags (httpOnly: false, secure: false)
  res.cookie('webhook_nonce', nonce, {
    httpOnly: false,
    secure: false
  });

  res.json({ nonce, signature, encrypted });
});

// MEDIUM: Open Redirect — unvalidated redirect target from query parameter
router.get('/callback', (req, res) => {
  const { returnUrl } = req.query;
  if (returnUrl) {
    return res.redirect(returnUrl);
  }
  res.json({ status: 'ok' });
});

// MEDIUM: ReDoS — user-controlled regex pattern compiled directly
router.post('/filter', (req, res) => {
  const { pattern, text } = req.body;
  const regex = new RegExp(pattern);
  const matched = regex.test(text || '');
  res.json({ matched });
});

module.exports = router;
