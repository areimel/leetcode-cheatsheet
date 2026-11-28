/** Home-page dashboard: fills statuses from storage, counts, bar, filter, reset. */
import { getAll, onChange, setStatus, STATUS_LABELS, type Status } from '@scripts/progress';

const GLYPHS: Record<Status, string> = { todo: '○', done: '✓', review: '↻' };
const root = document.querySelector<HTMLElement>('[data-overview]');

if (root) {
	const $ = <T extends HTMLElement>(sel: string) => root.querySelector<T>(sel)!;
	const rows = [...root.querySelectorAll<HTMLElement>('li[data-slug]')];
	const groups = [...root.querySelectorAll<HTMLElement>('[data-group]')];
	const total = Number(root.dataset.total);
	let filter = 'all';

	function render() {
		const all = getAll();
		let done = 0;
		let review = 0;
		for (const row of rows) {
			const status = all[row.dataset.slug!] ?? 'todo';
			if (status === 'done') done++;
			if (status === 'review') review++;
			row.dataset.status = status;
			row.hidden = filter !== 'all' && status !== filter;
			row.querySelector('.marker')!.textContent = GLYPHS[status];
			row.querySelector('[data-status-label]')!.textContent = ` (${STATUS_LABELS[status].toLowerCase()})`;
		}
		let visible = 0;
		for (const group of groups) {
			const items = [...group.querySelectorAll<HTMLElement>('li')];
			const shown = items.filter((li) => !li.hidden).length;
			visible += shown;
			group.hidden = shown === 0;
			group.querySelector('[data-group-done]')!.textContent = String(
				items.filter((li) => li.dataset.status === 'done').length,
			);
		}
		$('[data-done]').textContent = String(done);
		$('[data-review]').textContent = String(review);
		$('[data-bar]').setAttribute('aria-valuenow', String(done));
		$('[data-fill]').style.width = `${total ? (done / total) * 100 : 0}%`;
		$('[data-empty]').hidden = visible > 0;
	}

	for (const button of root.querySelectorAll<HTMLButtonElement>('[data-filter]')) {
		button.addEventListener('click', () => {
			filter = button.dataset.filter!;
			for (const b of root.querySelectorAll('[data-filter]'))
				b.setAttribute('aria-pressed', String(b === button));
			render();
		});
	}

	const reset = $<HTMLButtonElement>('[data-reset]');
	let timer: number | undefined;
	const disarm = () => {
		clearTimeout(timer);
		reset.textContent = 'Reset progress';
		reset.classList.remove('armed');
	};
	reset.addEventListener('click', () => {
		if (!reset.classList.contains('armed')) {
			reset.textContent = 'Really reset?';
			reset.classList.add('armed');
			timer = window.setTimeout(disarm, 4000);
			return;
		}
		disarm();
		for (const slug of Object.keys(getAll())) setStatus(slug, 'todo');
	});
	reset.addEventListener('blur', disarm);

	render();
	onChange(render);
}
