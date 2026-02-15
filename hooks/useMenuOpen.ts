import { useSyncExternalStore } from 'react'

let isOpen = false
const listeners = new Set<() => void>()

const menuStore = {
  get: () => isOpen,
  set: (value: boolean) => {
    if (value === isOpen) return
    isOpen = value
    listeners.forEach((cb) => cb())
  },
  toggle: () => {
    isOpen = !isOpen
    listeners.forEach((cb) => cb())
  },
  subscribe: (cb: () => void) => {
    listeners.add(cb)
    return () => listeners.delete(cb)
  },
}

export default function useMenuOpen() {
  const isMenuOpen = useSyncExternalStore(menuStore.subscribe, menuStore.get, menuStore.get)

  return {
    isMenuOpen,
    setIsMenuOpen: menuStore.set,
    toggleMenu: menuStore.toggle,
  }
}
