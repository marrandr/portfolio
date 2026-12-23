/**
 * Préfixe un chemin interne avec le `base` du site.
 * `BASE_URL` peut se terminer ou non par « / » selon la config : on normalise.
 */
export function withBase(path = ''): string {
	const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
	return `${base}/${path.replace(/^\/+/, '')}`;
}
