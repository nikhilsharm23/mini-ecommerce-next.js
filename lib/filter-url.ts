export function updateFilterUrl(current: URLSearchParams, pathname: string, key: string, value: string) {
  const next = new URLSearchParams(current.toString());
  if (!value || (key === "category" && value === "all")) next.delete(key);
  else next.set(key, value);
  const search = next.toString();
  return search ? `${pathname}?${search}` : pathname;
}

export function readMaxPrice(value: string | null) {
  const parsed = Number((value || "0-1000").split("-").at(-1));
  return Number.isFinite(parsed) ? Math.min(1000, Math.max(0, parsed)) : 1000;
}
