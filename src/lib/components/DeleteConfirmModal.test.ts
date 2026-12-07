// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/svelte';
import DeleteConfirmModal from './DeleteConfirmModal.svelte';

vi.mock('$lib/components/Toast.svelte', () => ({
	addToast: vi.fn(),
}));

describe('DeleteConfirmModal', () => {
	const defaultProps = {
		open: true,
		keys: ['file.txt'],
		bucket: 'test-bucket',
		onconfirm: vi.fn(),
	};

	it('renders a dialog with the delete confirmation', () => {
		render(DeleteConfirmModal, { props: defaultProps });
		expect(screen.getByRole('dialog', { name: 'Confirm Delete' })).toBeTruthy();
		expect(screen.getByRole('button', { name: 'Delete' })).toBeTruthy();
	});

	it('lists a single file', () => {
		render(DeleteConfirmModal, { props: { ...defaultProps, keys: ['document.pdf'] } });
		expect(screen.getByText('Delete 1 item?')).toBeTruthy();
		expect(screen.getByText(/document\.pdf/)).toBeTruthy();
	});

	it('warns that folder contents are deleted recursively', () => {
		render(DeleteConfirmModal, { props: { ...defaultProps, keys: ['docs/'] } });
		expect(screen.getByText('Delete folder "docs"?')).toBeTruthy();
		expect(screen.getByText('everything inside')).toBeTruthy();
	});

	it('truncates long key lists', () => {
		const keys = ['a.txt', 'b.txt', 'c.txt', 'd.txt', 'e.txt', 'f.txt'];
		render(DeleteConfirmModal, { props: { ...defaultProps, keys } });
		expect(screen.getByText('Delete 6 items?')).toBeTruthy();
		expect(screen.getByText(/and 4 more/)).toBeTruthy();
	});

	it('renders nothing when closed', () => {
		render(DeleteConfirmModal, { props: { ...defaultProps, open: false } });
		expect(screen.queryByRole('dialog')).toBeNull();
	});
});
