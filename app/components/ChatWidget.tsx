'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowUpRight, Check, ChevronRight, LoaderCircle, MessageCircle, RotateCcw, Send, WifiOff, X } from 'lucide-react'
import { useConversation } from '../lib/chat/useConversation'
import type { ChatHandoff, ChatLanguage, ChatReply, DiagnosticContext } from '../lib/chat/contracts'
import '../chat.css'

const starters = ['Choisir un produit', 'Réparer mon téléphone', 'Vérifier une compatibilité', 'Horaires et adresse', 'Contacter le magasin']
export type ChatOpening = { id: number; diagnostic: DiagnosticContext }

function Handoff({ action, language, navigate }: { action: ChatHandoff; language: ChatLanguage; navigate: (url: string) => void }) {
  const [draft, setDraft] = useState(action.message)
  const [prepared, setPrepared] = useState(action)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const changed = draft !== prepared.message
  const contactNote = { fr: 'Les coordonnées du magasin sont dans la section Contact.', en: 'The Contact section has the store’s verified contact details.', ar: 'معلومات المتجر موجودة في قسم التواصل.', darija: 'معلومات المحل فبلاصة التواصل.', 'darija-latin': 'Ma3loumat lma7al f section Contact.' }[language]
  const labels = {
    fr: ['Relire ou modifier le message', 'Message à transmettre', 'Préparer le lien', 'Confirmez l’envoi vous-même dans WhatsApp.'],
    en: ['Review or edit message', 'Message to the store', 'Prepare link', 'Confirm sending yourself in WhatsApp.'],
    ar: ['راجع الرسالة أو عدلها', 'الرسالة إلى المتجر', 'تجهيز الرابط', 'أكد الإرسال بنفسك في واتساب.'],
    darija: ['قرا الرسالة ولا بدلها', 'الرسالة للمحل', 'وجد الرابط', 'أكد الإرسال براسك فواتساب.'],
    'darija-latin': ['9ra wla beddel lmessage', 'Message lma7al', 'Wejjed lien', 'Akked l2irsal brassek f WhatsApp.'],
  }[language]
  async function prepare(event: FormEvent) {
    event.preventDefault(); setBusy(true); setError('')
    try {
      const response = await fetch('/api/chat/handoff', { method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: AbortSignal.timeout(8000), body: JSON.stringify({ message: draft, language }) })
      if (!response.ok) throw new Error()
      setPrepared(await response.json())
    } catch { setError('Impossible de préparer le lien. Réessayez ou utilisez les coordonnées du magasin.') }
    finally { setBusy(false) }
  }
  return (
    <div className="chat-handoff">
      <details>
        <summary>{labels[0]}</summary>
        <form onSubmit={prepare}>
          <label>{labels[1]}<textarea dir="auto" rows={4} value={draft} maxLength={2400} required onChange={event => setDraft(event.target.value)} /></label>
          {changed && <button type="submit" className="chat-prepare" disabled={busy || !draft.trim()}>{busy ? <LoaderCircle size={15} aria-hidden="true" /> : <Check size={15} aria-hidden="true" />}{labels[2]}</button>}
        </form>
      </details>
      {error && <p role="alert" className="chat-inline-error">{error} <Link href="/#contact" onClick={event => { event.preventDefault(); navigate('/#contact') }}>Contact</Link></p>}
      {!changed && <a className="chat-whatsapp" href={prepared.url} target={prepared.kind === 'whatsapp' ? '_blank' : undefined} rel={prepared.kind === 'whatsapp' ? 'noopener noreferrer' : undefined} onClick={event => { if (prepared.kind === 'contact') { event.preventDefault(); navigate('/#contact') } }}><MessageCircle size={17} aria-hidden="true" />{prepared.label}<ArrowUpRight size={15} aria-hidden="true" /></a>}
      <small>{prepared.kind === 'contact' ? contactNote : labels[3]}</small>
    </div>
  )
}

function ReplyExtras({ reply, navigate }: { reply: ChatReply; navigate: (url: string, id?: string) => void }) {
  return <>
    {!!reply.products.length && <div className="chat-products">{reply.products.map(product => <a className="chat-product" key={product.id} href={product.url} onClick={event => { event.preventDefault(); navigate(product.url, product.id) }}><Image src={product.image} alt="" width={64} height={72} /><span><strong>{product.name}</strong><small>{product.description}</small></span><ChevronRight size={16} aria-hidden="true" /></a>)}</div>}
    {!!reply.links.length && <div className="chat-links">{reply.links.map(link => <a key={link.id} href={link.url} onClick={event => { event.preventDefault(); navigate(link.url) }}>{link.label}<ArrowUpRight size={13} aria-hidden="true" /></a>)}</div>}
    {reply.handoff && <Handoff action={reply.handoff} language={reply.language} navigate={navigate} />}
  </>
}

export default function ChatWidget({ opening, navigate }: { opening: ChatOpening | null; navigate: (url: string, id?: string) => void }) {
  const chat = useConversation()
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState('')
  const dialog = useRef<HTMLDialogElement>(null)
  const launcher = useRef<HTMLButtonElement>(null)
  const input = useRef<HTMLTextAreaElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  const log = useRef<HTMLDivElement>(null)
  const previousFocus = useRef<HTMLElement | null>(null)
  const restoreFocus = useRef(true)
  const handledOpening = useRef(0)
  const send = chat.send
  const latest = chat.messages.at(-1)?.reply

  // This opens only in response to the visitor choosing the diagnostic CTA.
  useEffect(() => {
    if (!opening || handledOpening.current === opening.id) return
    handledOpening.current = opening.id
    previousFocus.current = document.activeElement as HTMLElement | null
    const timer = setTimeout(() => {
      setOpen(true)
      void send('Je souhaite poursuivre avec les réponses de mon diagnostic.', opening.diagnostic)
    }, 0)
    return () => clearTimeout(timer)
  }, [opening, send])

  useEffect(() => {
    if (!open) return
    const element = dialog.current
    const openingControl = launcher.current
    restoreFocus.current = true
    const previousOverflow = document.body.style.overflow
    element?.showModal()
    document.body.style.overflow = 'hidden'
    if (window.matchMedia('(max-width: 560px)').matches) title.current?.focus()
    else input.current?.focus()
    const viewport = window.visualViewport
    const resize = () => {
      if (!viewport || !element) return
      element.style.setProperty('--chat-mobile-height', `${Math.max(160, viewport.height - 24)}px`)
      element.style.setProperty('--chat-mobile-top', `${viewport.offsetTop + 12}px`)
    }
    resize(); viewport?.addEventListener('resize', resize); viewport?.addEventListener('scroll', resize)
    return () => {
      element?.close(); document.body.style.overflow = previousOverflow
      viewport?.removeEventListener('resize', resize); viewport?.removeEventListener('scroll', resize)
      const target = previousFocus.current?.isConnected ? previousFocus.current : openingControl
      if (restoreFocus.current) requestAnimationFrame(() => target?.focus({ preventScroll: true }))
    }
  }, [open])

  useEffect(() => { if (open && log.current) log.current.scrollTop = log.current.scrollHeight }, [chat.messages, chat.pending, chat.error, open])

  function submit(event: FormEvent) {
    event.preventDefault()
    if (!draft.trim() || chat.pending || !chat.online || chat.expired) return
    void send(draft); setDraft(''); input.current?.focus()
  }
  function follow(url: string, id?: string) { restoreFocus.current = false; setOpen(false); navigate(url, id) }
  const notice = latest?.notice

  return <>
    <button ref={launcher} className="chat-launcher" type="button" aria-label="Ouvrir l’assistant du magasin" aria-haspopup="dialog" aria-expanded={open} aria-controls="store-chat" hidden={open} onClick={() => { previousFocus.current = document.activeElement as HTMLElement | null; setOpen(true) }}><MessageCircle size={21} aria-hidden="true" /><span>Une question ?</span></button>
    <dialog ref={dialog} id="store-chat" className="chat-panel" aria-labelledby="chat-title" aria-describedby="chat-disclosure" onCancel={() => setOpen(false)} onKeyDown={event => {
      if (event.key !== 'Tab') return
      const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], textarea:not([disabled]), input:not([disabled]), summary, [tabindex]')).filter(control => control.tabIndex >= 0 && control.getClientRects().length > 0)
      const first = controls[0]
      const last = controls.at(-1)
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus() }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus() }
    }} onClick={event => { if (event.target === event.currentTarget) { const rect = event.currentTarget.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) setOpen(false) } }}>
      <header className="chat-header">
        <Image src="/images/electro-smartphone-logo.png" alt="Electro Smartphone" width={60} height={40} />
        <div><h2 ref={title} tabIndex={-1} id="chat-title">Assistant du magasin</h2><p id="chat-disclosure">Assistant virtuel · Electro Smartphone</p></div>
        <button className="chat-icon" type="button" aria-label="Recommencer la conversation" onClick={() => { chat.restart(); setDraft(''); input.current?.focus() }}><RotateCcw size={17} aria-hidden="true" /></button>
        <button className="chat-icon" type="button" aria-label="Fermer l’assistant" onClick={() => setOpen(false)}><X size={20} aria-hidden="true" /></button>
      </header>
      <div className="chat-mode" role="status">{chat.mode === 'checking' ? 'Connexion au service…' : chat.mode === 'limited' ? notice === 'provider-error' ? 'Service IA indisponible · réponses FAQ vérifiées' : notice === 'policy-filter' ? 'Réponse remplacée par une indication vérifiée' : 'Mode FAQ limité · service IA non configuré' : 'Aide virtuelle · vérifiez les points incertains avec le magasin'}</div>
      <div ref={log} className="chat-log" role="log" aria-label="Conversation avec l’assistant" aria-live="polite" aria-relevant="additions" aria-atomic="false" tabIndex={0}>
        <div className="chat-welcome"><span className="chat-hello">Bonjour, comment vous aider ?</span><p>Un choix, une compatibilité ou un souci avec votre téléphone ? Parlez-moi en français, en darija, en arabe ou en anglais.</p><small>Ne partagez aucun mot de passe, code privé ou donnée bancaire.</small></div>
        {!chat.messages.length && <div className="chat-starters" aria-label="Commencer une conversation">{starters.map(starter => <button key={starter} type="button" disabled={chat.pending || !chat.online} onClick={() => void send(starter)}>{starter}<ChevronRight size={14} aria-hidden="true" /></button>)}</div>}
        {chat.messages.map(message => <div key={message.id} className={`chat-message chat-${message.sender}`} dir={/[\u0600-\u06ff]/.test(message.text) ? 'rtl' : 'ltr'} lang={message.reply?.language === 'ar' || message.reply?.language === 'darija' ? 'ar' : message.reply?.language === 'darija-latin' ? 'ary-Latn' : message.reply?.language}><span className="sr-only">{message.sender === 'user' ? 'Vous : ' : 'Assistant virtuel : '}</span><p>{message.text}</p>{message.reply && <ReplyExtras reply={message.reply} navigate={follow} />}</div>)}
        {chat.pending && <p className="chat-loading" role="status"><LoaderCircle size={16} aria-hidden="true" />L’assistant prépare une réponse…</p>}
      </div>
      {!chat.online && <p className="chat-error" role="status"><WifiOff size={16} aria-hidden="true" />Hors ligne : retrouvez une connexion pour continuer.</p>}
      {chat.error && <div className="chat-error" role="alert"><p>{chat.error}</p>{!chat.expired && <button type="button" onClick={chat.retry} disabled={chat.pending || !chat.online}>Réessayer</button>}<Link href="/#contact" onClick={event => { event.preventDefault(); follow('/#contact') }}>Coordonnées du magasin</Link></div>}
      <form className="chat-composer" onSubmit={submit}>
        <label className="sr-only" htmlFor="chat-input">Votre message à l’assistant</label>
        <textarea ref={input} id="chat-input" value={draft} dir="auto" rows={2} maxLength={1500} placeholder="Écrivez votre question…" disabled={chat.expired} onChange={event => setDraft(event.target.value)} onKeyDown={event => { if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) { event.preventDefault(); if (draft.trim() && !chat.pending && chat.online && !chat.expired) { void send(draft); setDraft('') } } }} />
        <button type="submit" aria-label="Envoyer le message" disabled={!draft.trim() || chat.pending || !chat.online || chat.expired}><Send size={18} aria-hidden="true" /></button>
      </form>
      <p className="chat-privacy">Historique gardé en mémoire pendant cette session. En mode connecté, les messages sont transmis au fournisseur IA.</p>
    </dialog>
  </>
}
