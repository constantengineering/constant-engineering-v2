import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildQualificationUpdate, assembleChatReply, createReplyStreamer } from '../server/utils/agentPrompt'
import { buildCaptureQualification } from '../server/utils/qualificationFlow'
import { validateChatBody } from '../server/utils/chatValidation'
import { validateLeadBody, LIMITS } from '../server/utils/leadValidation'
import { buildLeadTranscript, getLeadErrorMessage, LEAD_TRANSCRIPT_MAX } from '../utils/leadSubmission'

const lead = { name: 'Abebe Kebede', email: 'a@example.com', phone: '+251 911 123 456' }
const LONG =
  'We are building a new cold storage facility in Adama and need a full package: two chillers, a 300 kVA standby generator, an ATS and the main distribution panel. Can you handle supply and installation, and what is the lead time?'

// --- notes must fit the 200-char qualification limit the server itself enforces ---

test('lead submits after a multi-turn chat reaches the contact form', () => {
  const msgs = [
    { role: 'user' as const, content: 'Do you supply diesel generators for a hospital?' },
    { role: 'assistant' as const, content: 'Yes, we supply Perkins and Cummins diesel generators with installation, commissioning and maintenance for hospitals and other critical facilities.' },
    { role: 'user' as const, content: 'I need a 250 kva one, please call me' }
  ]
  const qual = buildCaptureQualification(msgs, msgs[2].content, {})
  assert.equal(validateLeadBody({ ...lead, qualification: qual }).qualification.capacity, '250 KVA')
})

test('a message over 200 chars does not break the next message or the lead', () => {
  assert.ok(LONG.length > 200)
  const qual = buildQualificationUpdate(LONG, {})
  const next = {
    messages: [
      { role: 'user', content: LONG },
      { role: 'assistant', content: 'Yes, we can.' },
      { role: 'user', content: 'ok' }
    ],
    qualification: qual
  }
  assert.doesNotThrow(() => validateChatBody(next))
  assert.doesNotThrow(() => validateLeadBody({ ...lead, qualification: qual }))
})

// --- transcript must fit the lead endpoint's limit, keeping the latest messages ---

test('client transcript limit matches the server limit', () => {
  assert.equal(LEAD_TRANSCRIPT_MAX, LIMITS.transcript)
})

test('a long chat transcript is trimmed from the oldest end and accepted', () => {
  const messages = Array.from({ length: 60 }, (_, i) => ({
    role: i % 2 ? 'bot' : 'user',
    content: `message ${i} ` + 'x'.repeat(300)
  }))
  const transcript = buildLeadTranscript(messages)
  assert.ok(transcript.length <= LIMITS.transcript, String(transcript.length))
  assert.ok(transcript.includes('message 59 '), 'keeps the latest message')
  assert.ok(!transcript.includes('message 0 '), 'drops the oldest message')
  assert.doesNotThrow(() => validateLeadBody({ ...lead, transcript }))
})

test('a short transcript is unchanged', () => {
  assert.equal(
    buildLeadTranscript([{ role: 'user', content: 'hi' }, { role: 'bot', content: 'Hello.' }]),
    'Visitor: hi\nAssistant: Hello.'
  )
})

// --- visitors see why a lead was rejected ---

test('validation errors are shown to the visitor', () => {
  const err = { statusCode: 400, data: { statusCode: 400, statusMessage: 'Name contains invalid characters.' } }
  assert.equal(getLeadErrorMessage(err, '+251 924 909 098'), 'Name contains invalid characters. Please check your details and try again.')
})

test('server and network errors keep the generic message', () => {
  const generic = 'Could not send your request. Please call +251 924 909 098.'
  assert.equal(getLeadErrorMessage({ statusCode: 502, data: { statusMessage: 'Failed to deliver lead.' } }, '+251 924 909 098'), generic)
  assert.equal(getLeadErrorMessage(new TypeError('fetch failed'), '+251 924 909 098'), generic)
})

// --- streaming: deltas go out as chunks arrive and add up to the sanitized reply ---

function streamAll(chunks: string[]) {
  const s = createReplyStreamer()
  const deltas = chunks.map((c) => s.push(c))
  deltas.push(s.finish())
  return deltas
}

test('streamed deltas add up to exactly the sanitized full reply', () => {
  const cases = [
    ['We supply Perkins and', ' Cummins generators up to 2000 KVA.'],
    ['Details: https://constan', 'teng.com/products/diesel-generators and more.'],
    ['Please ', 'visit', ' our office in Addis Ababa', '.'],
    ['Yes', ', we install', ' and maintain\n', 'chillers', ' .'],
    ['look at', ' .']
  ]
  for (const chunks of cases) {
    assert.equal(streamAll(chunks).join(''), assembleChatReply(chunks), JSON.stringify(chunks))
  }
})

test('text is sent before the reply is finished', () => {
  const deltas = streamAll(['We supply Perkins and Cummins ', 'generators ', 'up to 2000 KVA.'])
  assert.ok(deltas[0].length > 0, 'first chunk produced output')
})

test('a URL is never sent half-way through', () => {
  for (const d of streamAll(['See https://constan', 'teng.com/x now', ' ok'])) {
    assert.ok(!/https?:|constan|teng\.com/.test(d), JSON.stringify(d))
  }
})
