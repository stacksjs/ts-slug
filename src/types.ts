// eslint-disable-next-line ts/no-empty-object-type
export type SlugLocale = 'bg' | 'de' | 'sr' | 'uk' | (string & {})

export type SlugMode = 'rfc3986' | 'pretty'

// Define types for the slug function
export interface SlugOptions {
  replacement?: string
  charmap?: Record<string, string>
  multicharmap?: Record<string, string>
  remove?: RegExp | null
  lower?: boolean
  trim?: boolean
  mode?: SlugMode
  locale?: SlugLocale
  fallback?: boolean
  debug?: boolean
}

export interface SlugModes {
  rfc3986: SlugOptions
  pretty: SlugOptions
}

export interface SlugDefaults {
  charmap: Record<string, string>
  multicharmap: Record<string, string>
  mode: SlugMode
  modes: SlugModes
  fallback: boolean
}

// Extend the slug function with properties
export interface SlugFunction {
  (string: string, opts?: SlugOptions | string): string
  charmap: Record<string, string>
  multicharmap: Record<string, string>
  defaults: SlugDefaults
  reset: () => void
  extend: (customMap: Record<string, string>) => void
  setLocale: (locale: SlugLocale) => void
}
