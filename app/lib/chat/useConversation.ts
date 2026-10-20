'use client'

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import type { ChatReply, DiagnosticContext } from './contracts'

export type ChatMessage = { id: number; sender: 'user' | 'assistant'; text: string; reply?: ChatReply }
function subscribeOnline(callback: () => void) {
  window.addEventListener('online', callback); window.addEventListener('offline', callback)
  return () => { window.removeEventListener('online', callback); window.removeEventListener('offline', callback) }
}
const errorLabels: Record<string, string> = {
  RATE_LIMITED: 'Quelques instants de patience : réessayez dans une minute.',
  CONVERSATION_EXPIRED: 'Cette session a expiré. Recommencez une conversation pour continuer.',
  INVALID_REQUEST: 'Votre message est trop long ou incomplet. Modifiez-le puis réessayez.',
  BUSY: 'L’assistant reçoit plusieurs demandes. Réessayez dans un instant.',
}

export function useConversation() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  const [expired, setExpired] = useState(false)
  const [mode, setMode] = useState<'live' | 'limited' | 'checking'>('checking')
  const token = useRef<string | undefined>(undefined)
  const context = useRef<DiagnosticContext | undefined>(undefined)
  const controller = useRef<AbortController | null>(null)
  const lastRequest = useRef<{ message: string; diagnostic?: DiagnosticContext } | null>(null)
  const sequence = useRef(0)
  const counter = useRef(0)
  const online = useSyncExternalStore(subscribeOnline, () => navigator.onLine, () => true)

  useEffect(() => {
    const abort = new AbortController()
    fetch('/api/chat', { signal: abort.signal, cache: 'no-store' }).then(response => response.json()).then(data => setMode(data.mode === 'live' ? 'live' : 'limited')).catch(() => { if (!abort.signal.aborted) setMode('limited') })
    return () => { abort.abort(); controller.current?.abort() }
  }, [])

  const send = useCallback(async (message: string, diagnostic?: DiagnosticContext, retry = false) => {
    if (!message.trim() || (controller.current && !diagnostic)) return
    if (controller.current && diagnostic) { sequence.current++; controller.current.abort(); controller.current = null }
    const request = { message: message.trim(), diagnostic: diagnostic || context.current }
    lastRequest.current = request
    if (diagnostic) context.current = diagnostic
    if (!retry) setMessages(current => [...current, { id: ++counter.current, sender: 'user', text: request.message }])
    if (!navigator.onLine) { setError('Vous êtes hors ligne. Retrouvez une connexion pour envoyer votre message.'); return }
    setError(''); setExpired(false); setPending(true)
    const generation = ++sequence.current
    const abort = new AbortController()
    controller.current = abort
    try {
      const response = await fetch('/api/chat', { method: 'POST', signal: AbortSignal.any([abort.signal, AbortSignal.timeout(26_000)]),
        headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...request, conversation: token.current }) })
      const data = await response.json()
      if (generation !== sequence.current) return
      if (!response.ok) {
        setExpired(data.error === 'CONVERSATION_EXPIRED')
        throw new Error(errorLabels[data.error] || 'L’assistant est momentanément inaccessible. Vous pouvez réessayer ou contacter le magasin.')
      }
      const reply = data as ChatReply
      token.current = reply.conversation
      setMode(reply.mode)
      setMessages(current => [...current, { id: ++counter.current, sender: 'assistant', text: reply.text, reply }])
    } catch (failure) {
      if (generation === sequence.current && !abort.signal.aborted) setError(failure instanceof Error && failure.message !== 'Failed to fetch' && failure.name !== 'TimeoutError' ? failure.message : 'La connexion a échoué. Votre message est conservé ; vous pouvez réessayer.')
    } finally {
      if (generation === sequence.current) { controller.current = null; setPending(false) }
    }
  }, [])

  const retry = () => { if (lastRequest.current) void send(lastRequest.current.message, lastRequest.current.diagnostic, true) }
  const restart = useCallback(() => {
    sequence.current++; controller.current?.abort(); controller.current = null
    token.current = undefined; context.current = undefined; lastRequest.current = null
    setMessages([]); setError(''); setExpired(false); setPending(false)
  }, [])

  return { messages, pending, error, expired, mode, online, send, retry, restart }
}
