import { useState } from 'react'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { CONTACT_EMAIL } from '../config'
import { Sheet } from '../glass/Sheet'
import './Contact.css'

const interests = [
  { label: 'Уебсайт', subject: 'Идея за нов уебсайт' },
  { label: 'Онлайн магазин', subject: 'Идея за онлайн магазин' },
  { label: 'Мобилно приложение', subject: 'Идея за мобилно приложение' },
  { label: 'Автоматизация', subject: 'Идея за автоматизация' },
]

const phoneNumbers = ['+359 88 728 6159', '+359 89 728 8330']

export function Contact() {
  const [interest, setInterest] = useState<number | null>(null)
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle')
  const selected = interest === null ? null : interests[interest]
  const subject = selected?.subject ?? 'Да обсъдим една идея'
  const body = `Здравейте, Kode!\n\n${selected ? `Интересувам се от ${selected.label.toLocaleLowerCase('bg')}.` : 'Имам идея, която искам да обсъдим.'}\n\nМалко повече за проекта:\n\n`
  const projectEmailHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
      setCopyState('copied')
    } catch {
      setCopyState('failed')
    }
  }

  return (
    <section id="contact" className="contact" tabIndex={-1} aria-labelledby="contact-title">
      <div className="shell">
        <h2 id="contact-title">Имате идея?<br />Да ѝ дадем живот.</h2>

        {/* The one sheet in the colour of the logo: this is where the page asks for something. */}
        <Sheet className="contact-pane pane--brand" data-tone="dark" data-tone-zone="dark" data-glint>
          <div className="contact-start">
            <p id="contact-interest-label">За какво си мислите?</p>
            <div className="contact-choices" role="group" aria-labelledby="contact-interest-label">
              {interests.map((item, index) => (
                <button
                  type="button"
                  key={item.label}
                  className={`choice glass${interest === index ? ' glass--tint' : ''}`}
                  aria-pressed={interest === index}
                  onClick={() => setInterest(interest === index ? null : index)}
                >
                  {interest === index && <Check aria-hidden="true" />}
                  {item.label}
                </button>
              ))}
            </div>
            <a className="contact-cta btn glass glass--tint" href={projectEmailHref}>
              Напишете ни имейл<ArrowUpRight aria-hidden="true" /><span className="sr-only">: {subject}</span>
            </a>
            <p className="contact-note">Разкажете ни какво искате да промените. Ние ще помислим как да го създадем.</p>
          </div>

          <address className="contact-direct">
            <div>
              <span className="contact-label">Един имейл разстояние</span>
              <div className="contact-email-row">
                <a className="contact-line" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                <button className="contact-copy glass" type="button" onClick={copyEmail} aria-label={copyState === 'copied' ? 'Имейлът е копиран' : 'Копирайте имейл адреса'}>
                  {copyState === 'copied' ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                </button>
              </div>
              <span className="contact-feedback" role="status">
                {copyState === 'copied' && 'Имейлът е копиран.'}
                {copyState === 'failed' && 'Изберете адреса, за да го копирате, или натиснете, за да ни пишете.'}
              </span>
            </div>
            <div>
              <span className="contact-label">Ако предпочитате да се чуем</span>
              {phoneNumbers.map(phone => (
                <a className="contact-line" key={phone} href={`tel:${phone.replace(/\s/g, '')}`}>{phone}</a>
              ))}
            </div>
          </address>
        </Sheet>
      </div>
    </section>
  )
}
