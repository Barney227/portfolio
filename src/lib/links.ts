/** True only for a usable absolute http(s) URL. Optional links are hidden when this is false. */
export const isUrl = (l?: string): l is string => !!l && /^https?:\/\/\S+$/i.test(l.trim())

/** http(s) or mailto links (used for social and contact links). */
export const isContactUrl = (l?: string): boolean => !!l && /^(https?:\/\/\S+|mailto:\S+@\S+)$/i.test(l.trim())
