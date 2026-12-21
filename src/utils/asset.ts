/** Path file di /public yang aman untuk base path apa pun. */
export const asset = (p: string): string => `${import.meta.env.BASE_URL}${p.replace(/^\//, '')}`
