'use client'

import { useSyncExternalStore } from 'react'
import { products } from '../data/products'

const storageKey = 'electro-favorites'
const changeEvent = 'electro-favorites-changed'
let memoryValue = '[]'

function subscribe(onChange: () => void) {
  window.addEventListener('storage', onChange)
  window.addEventListener(changeEvent, onChange)
  return () => {
    window.removeEventListener('storage', onChange)
    window.removeEventListener(changeEvent, onChange)
  }
}

function getSnapshot() {
  try { return localStorage.getItem(storageKey) ?? memoryValue } catch { return memoryValue }
}

export function useFavorites() {
  const raw = useSyncExternalStore(subscribe, getSnapshot, () => '[]')
  let favorites: string[] = []
  try {
    const stored: unknown = JSON.parse(raw)
    if (Array.isArray(stored)) favorites = stored.filter((id): id is string => typeof id === 'string' && products.some(product => product.id === id))
  } catch { /* Ignore malformed browser storage. */ }

  function toggleFavorite(id: string) {
    const next = favorites.includes(id) ? favorites.filter(value => value !== id) : [...favorites, id]
    memoryValue = JSON.stringify(next)
    try { localStorage.setItem(storageKey, memoryValue) } catch { /* Keep favorites for this session if storage is unavailable. */ }
    window.dispatchEvent(new Event(changeEvent))
  }

  return { favorites, toggleFavorite }
}
