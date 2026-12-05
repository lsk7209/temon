/** Only render a result when its URL identifies one entry in the current catalogue. */
export function readMusicTasteResultType<T extends object>(
  catalogue: T,
  params: Pick<URLSearchParams, "getAll">,
): (keyof T & string) | null {
  const types = params.getAll("type")
  if (types.length !== 1) return null

  const type = types[0]
  return type && Object.prototype.hasOwnProperty.call(catalogue, type)
    ? (type as keyof T & string)
    : null
}
