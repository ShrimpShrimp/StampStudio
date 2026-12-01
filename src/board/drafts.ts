import type { Draft } from './types'

const KEY = 'shared-board-draft-v1'
type StoredDraft = Omit<Draft, 'blob'> & { blob: Blob | ArrayBuffer }

let opening: Promise<IDBDatabase> | undefined
function database() {
  return opening ??= new Promise((resolve, reject) => {
    const request = indexedDB.open('make-your-mark', 1)
    request.onupgradeneeded = () => request.result.createObjectStore('drafts')
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}
export async function readDraft(): Promise<Draft | null> {
  const db = await database()
  return new Promise((resolve, reject) => {
    const request = db.transaction('drafts').objectStore('drafts').get(KEY)
    request.onsuccess = () => {
      const saved: StoredDraft | undefined = request.result
      if (!saved) { resolve(null); return }
      const blob = saved.blob instanceof Blob ? saved.blob : new Blob([saved.blob], { type: 'image/png' })
      resolve({ ...saved, blob })
    }
    request.onerror = () => reject(request.error)
  })
}
export async function saveDraft(value: Draft | null) {
  const db = await database()
  // Some WebKit storage sessions cannot persist Blobs. Save the same bytes
  // directly, while continuing to read drafts saved by older versions.
  const saved: StoredDraft | null = value ? { ...value, blob: await value.blob.arrayBuffer() } : null
  return new Promise<void>((resolve, reject) => {
    const transaction = db.transaction('drafts', 'readwrite')
    const store = transaction.objectStore('drafts')
    if (saved) store.put(saved, KEY)
    else store.delete(KEY)
    transaction.oncomplete = () => resolve()
    transaction.onerror = () => reject(transaction.error)
    transaction.onabort = () => reject(transaction.error)
  })
}
