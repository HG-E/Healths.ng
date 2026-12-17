// Tests for the event listing rules. They run the rules file directly.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { eventDateOk, eventSlug, isEventVisible, isRealDate, isUpcoming } from '../lib/events/rules.ts'

const today = '2026-12-17'

test('an event is visible only when published and not over', () => {
  assert.equal(isEventVisible({ published: true, date: '2026-12-17' }, today), true, 'happens today')
  assert.equal(isEventVisible({ published: true, date: '2026-12-16' }, today), false, 'was yesterday')
  assert.equal(isEventVisible({ published: false, date: '2027-02-01' }, today), false, 'not approved')
  assert.equal(isEventVisible({ published: 'true', date: '2027-02-01' }, today), false, 'only a real yes counts')
  assert.equal(isEventVisible({ date: '2027-02-01' }, today), false, 'no approval at all')
  assert.equal(isEventVisible({ published: true }, today), false, 'no date')
  assert.equal(isUpcoming('soon', today), false, 'not a date')
})

test('a date must be real, not in the past and within a year', () => {
  assert.equal(isRealDate('2026-02-31'), false)
  assert.equal(isRealDate('2026-13-01'), false)
  assert.equal(isRealDate('26-1-1'), false)
  assert.equal(isRealDate('2028-02-29'), true)
  assert.equal(eventDateOk('2026-12-17', today), true)
  assert.equal(eventDateOk('2026-12-16', today), false, 'past')
  assert.equal(eventDateOk('2027-12-17', today), true, 'one year ahead')
  assert.equal(eventDateOk('2028-06-01', today), false, 'too far ahead')
  assert.equal(eventDateOk('', today), false)
  assert.equal(eventDateOk(undefined, today), false)
})

test('an event file name is safe', () => {
  const slug = eventSlug('Free BP checks <script> / Ikeja!', '../../Clinic é', 'HNGE-AB12CD')
  assert.match(slug, /^[a-z0-9-]+-ab12cd$/)
  assert.equal(eventSlug('???', '###', 'HNGE-ZZZ999'), 'event-zzz999')
})
