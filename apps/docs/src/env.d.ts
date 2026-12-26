/// <reference types="vite/client" />
declare const __APP_BUILD_DATE__: string

/** Notes de `apps/docs/nouveautes`, lues au build (voir scripts/nouveautes.mjs). */
declare module 'virtual:nouveautes' {
  export type NoteBlock =
    | { kind: 'text'; text: string }
    | { kind: 'list'; items: string[] }
    | { kind: 'code'; language: string; code: string }

  export interface Note {
    id: string
    title: string
    type: 'nouveau' | 'ameliore' | 'a-adapter'
    components: { name: string; story: string }[]
    content: NoteBlock[]
    todo: NoteBlock[]
  }

  export interface Release {
    /** Paquet publié, sans son préfixe `@dsfrkit/`. */
    package: string
    /** `null` tant que la version n'est pas publiée. */
    version: string | null
    /** Date de publication (AAAA-MM-JJ), si elle est connue. */
    date: string | null
    notes: Note[]
  }

  const releases: Release[]
  export default releases
}
