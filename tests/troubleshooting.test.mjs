import test from 'node:test'
import assert from 'node:assert/strict'
import { getTroubleshootingResult, initialAnswers, problems } from '../app/data/troubleshooting.ts'
import { business, whatsappUrl } from '../app/lib/business.ts'

for (const problem of problems.filter(item => item.id !== 'other')) {
  for (const symptom of problem.symptoms) {
    test(`${problem.label} : ${symptom.label} produces the correct guidance and WhatsApp summary`, () => {
      const result = getTroubleshootingResult({ ...initialAnswers, area: problem.id, symptomId: symptom.id, brand: 'Samsung', model: 'Galaxy A54' })
      assert.equal(result.detail, symptom.label)
      assert.equal(result.guidance, symptom.guidance)
      assert.equal(result.device, 'Samsung Galaxy A54')
      const url = new URL(whatsappUrl(result.message))
      assert.equal(url.hostname, 'wa.me')
      assert.equal(url.pathname, `/${business.whatsappNumber}`)
      assert.equal(url.searchParams.get('text'), result.message)
      assert.ok(result.message.includes(symptom.label))
      assert.ok(result.message.includes('Samsung Galaxy A54'))
    })
  }
}

test('swelling and abnormal heat surface safety guidance', () => {
  for (const symptomId of ['swollen', 'heat']) {
    const result = getTroubleshootingResult({ ...initialAnswers, area: 'battery', symptomId })
    assert.equal(result.safety, true)
    assert.match(result.guidance, /[Aa]rrêtez/)
    assert.match(result.guidance, /charger/)
    assert.match(result.guidance, /professionnel/)
  }
})

test('unknown device flags omit previously typed device details', () => {
  const result = getTroubleshootingResult({ ...initialAnswers, brand: 'Apple', model: 'iPhone 16', unknownBrand: true, unknownModel: true })
  assert.equal(result.device, 'Téléphone (marque et modèle à préciser)')
  assert.ok(!result.message.includes('iPhone 16'))
})

test('partial device details and empty optional description have useful fallbacks', () => {
  assert.equal(getTroubleshootingResult({ ...initialAnswers, model: '  Galaxy A54  ' }).device, 'Galaxy A54')
  const result = getTroubleshootingResult({ ...initialAnswers, area: 'other', description: '   ' })
  assert.equal(result.detail, 'Autre problème à préciser en atelier')
  assert.ok(result.guidance.length > 20)
  assert.equal(result.safety, false)
})

test('manual descriptions, accents, ampersands and newlines round trip safely', () => {
  const description = 'Son coupé & écran éteint ?\nAprès l’appel #2.'
  const result = getTroubleshootingResult({ ...initialAnswers, area: 'other', description })
  assert.equal(result.detail, description)
  const url = new URL(whatsappUrl(result.message))
  assert.equal(url.searchParams.get('text'), result.message)
  assert.equal([...url.searchParams.keys()].length, 1)
})

test('missing or invalid WhatsApp configuration falls back to the existing contact section', () => {
  for (const number of ['', 'invalid', '12', '12345678?text=bad']) assert.equal(whatsappUrl('Bonjour', number), '#contact')
  assert.equal(new URL(whatsappUrl('Bonjour', '+212 664-671918')).pathname, '/212664671918')
})
