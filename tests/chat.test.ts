import { test } from 'node:test'
import assert from 'node:assert/strict'
import { assembleChatReply } from '../server/utils/agentPrompt'
import { validateChatBody, ChatValidationError } from '../server/utils/chatValidation'
import { validateLeadBody, LeadValidationError } from '../server/utils/leadValidation'

// --- Reply assembly: streamed chunks must keep the spaces between them ---

test('keeps spaces at chunk boundaries', () => {
  assert.equal(
    assembleChatReply(['We supply Perkins and', ' Cummins generators up to 2000 KVA.']),
    'We supply Perkins and Cummins generators up to 2000 KVA.'
  )
})

test('strips a URL that is split across chunks', () => {
  const reply = assembleChatReply(['Details: https://constan', 'teng.com/products/diesel-generators ok'])
  assert.ok(!/constan|teng\.com|products\//.test(reply), reply)
})

test('still strips whole URLs and trims the result', () => {
  assert.equal(assembleChatReply(['  Hello https://example.com/x there.  ']), 'Hello there.')
})

// --- Chat validation: ordinary text is allowed, HTML event handlers are not ---

const chat = (content: string) => ({ messages: [{ role: 'user', content }] })

test('accepts ordinary messages containing "on…=" text', () => {
  for (const text of ['my phone = 0911 123456', 'load condition = 80%', 'connection=3 phase', 'online = yes']) {
    assert.equal(validateChatBody(chat(text)).lastUserMessage, text)
  }
})

test('accepts an assistant reply with "on…=" text earlier in the history', () => {
  const body = {
    messages: [
      { role: 'user', content: 'hi' },
      { role: 'assistant', content: 'Rated condition = continuous duty.' },
      { role: 'user', content: 'ok' }
    ]
  }
  assert.equal(validateChatBody(body).messages.length, 3)
})

test('rejects HTML event handlers and scripts', () => {
  for (const text of ['<img src=x onerror=alert(1)>', '<svg onload = "x">', '<img/onerror=alert(1)>', '<script>alert(1)</script>', 'javascript:alert(1)']) {
    assert.throws(() => validateChatBody(chat(text)), ChatValidationError, text)
  }
})

// --- Lead validation: the transcript and notes carry the same chat text ---

const lead = (extra: Record<string, unknown>) => ({
  name: 'Abebe Kebede',
  email: 'a@example.com',
  phone: '+251 911 123 456',
  ...extra
})

test('lead accepts a transcript and notes containing "on…=" text', () => {
  const out = validateLeadBody(
    lead({ transcript: 'Visitor: my phone = 0911 123456', qualification: { notes: 'load condition = 80%' } })
  )
  assert.equal(out.qualification.notes, 'load condition = 80%')
})

test('lead rejects HTML event handlers', () => {
  assert.throws(() => validateLeadBody(lead({ company: '<img src=x onerror=alert(1)>' })), LeadValidationError)
})
