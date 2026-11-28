/** Study progress, stored in the browser. The only module that touches localStorage. */
export type Status = 'todo' | 'done' | 'review';

export const STATUSES: readonly Status[] = ['todo', 'done', 'review'];
export const STATUS_LABELS: Record<Status, string> = {
	todo: 'To do',
	done: 'Done',
	review: 'Needs review',
};
export const PROGRESS_EVENT = 'lc-progress-change';
const STORAGE_KEY = 'lc-progress';

export function getAll(): Record<string, Status> {
	try {
		return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}');
	} catch {
		return {};
	}
}

export function getStatus(slug: string): Status {
	return getAll()[slug] ?? 'todo';
}

export function setStatus(slug: string, status: Status): void {
	const all = getAll();
	if (status === 'todo') delete all[slug];
	else all[slug] = status;
	localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
	window.dispatchEvent(new CustomEvent(PROGRESS_EVENT, { detail: { slug, status } }));
}

/** Run `callback` whenever progress changes, in this tab or another one. */
export function onChange(callback: () => void): void {
	window.addEventListener(PROGRESS_EVENT, callback);
	window.addEventListener('storage', (event) => {
		if (event.key === STORAGE_KEY) callback();
	});
}
