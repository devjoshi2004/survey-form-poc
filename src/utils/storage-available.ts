/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
// ----------------------------------------------------------------------
export const setLocal = (key: string, value: any) => {
  return localStorage.setItem(key, value)
}

export const getLocal = (key: string) => {
  const item = localStorage.getItem(key)
  return item
}

export const removeLocal = (key: string) => {
  return localStorage.removeItem(key)
}
