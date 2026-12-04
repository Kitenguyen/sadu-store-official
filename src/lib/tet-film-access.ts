export const TET_FILM_UNLOCK_EVENT = "sadu:tet-film-unlocked";
const TET_FILM_UNLOCK_STORAGE_KEY = "sadu-tet-film-unlocked";
const PUBLIC_RELEASE_AT = new Date("2026-12-25T00:00:00+07:00").getTime();

export function isTetFilmPubliclyAvailable() {
  return Date.now() >= PUBLIC_RELEASE_AT;
}

export function isTetFilmUnlocked() {
  if (isTetFilmPubliclyAvailable()) return true;
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(TET_FILM_UNLOCK_STORAGE_KEY) === "1";
}

export function unlockTetFilm() {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(TET_FILM_UNLOCK_STORAGE_KEY, "1");
  window.dispatchEvent(new Event(TET_FILM_UNLOCK_EVENT));
}
