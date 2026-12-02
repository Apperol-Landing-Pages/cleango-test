import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { SignIn } from './sign-in';

function setup(props: Partial<Parameters<typeof SignIn>[0]> = {}) {
  const submit = vi.fn();
  render(
    <SignIn
      onSignIn={submit}
      onRecovery={vi.fn()}
      onDownload={vi.fn()}
      {...props}
    />,
  );
  return { submit, user: userEvent.setup() };
}
describe('Hush Key sign in', () => {
  it('accepts a whole formatted key via paste and preserves leading zeroes', async () => {
    const { submit, user } = setup();
    await user.click(screen.getByLabelText('Hush Key digits 1 to 4'));
    await user.paste('0000 1111 2222 3333');
    await user.click(screen.getByRole('button', { name: 'Sign in' }));
    expect(submit).toHaveBeenCalledExactlyOnceWith('0000111122223333');
  });
  it('keeps all fields masked until explicit reveal', async () => {
    const { user } = setup({ initialValue: '0000111122223333' });
    const input = screen.getByLabelText('Hush Key digits 1 to 4');
    expect(input).toHaveAttribute('type', 'password');
    await user.click(screen.getByRole('button', { name: 'Show key' }));
    expect(input).toHaveAttribute('type', 'text');
    await user.click(screen.getByRole('button', { name: 'Hide key' }));
    expect(input).toHaveAttribute('type', 'password');
  });
  it('focuses the incomplete group and exposes its validation error', async () => {
    const { submit, user } = setup({ initialValue: '00001111' });
    await user.click(screen.getByRole('button', { name: 'Sign in' }));
    const input = screen.getByLabelText('Hush Key digits 9 to 12');
    expect(input).toHaveFocus();
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription(
      'Enter all 16 digits of your Hush Key.',
    );
    expect(submit).not.toHaveBeenCalled();
  });
  it('blocks editing and duplicate submission while signing in', async () => {
    const { submit, user } = setup({
      pending: true,
      initialValue: '0000111122223333',
    });
    expect(screen.getByLabelText('Hush Key digits 1 to 4')).toBeDisabled();
    const button = screen.getByRole('button', { name: 'Sign in' });
    expect(button).toHaveAttribute('aria-busy', 'true');
    await user.click(button);
    expect(submit).not.toHaveBeenCalled();
  });
  it.each([0, 1, 2, 3])(
    'does not erase other groups when group %i is already full',
    async (index) => {
      const { submit, user } = setup({ initialValue: '0000111122223333' });
      const field = screen.getByLabelText(
        `Hush Key digits ${index * 4 + 1} to ${index * 4 + 4}`,
      );
      await user.click(field);
      await user.keyboard('{End}9');
      expect(field).toHaveFocus();
      await user.click(screen.getByRole('button', { name: 'Sign in' }));
      expect(submit).toHaveBeenCalledExactlyOnceWith('0000111122223333');
    },
  );
  it('replaces a selected group without changing its neighbours', async () => {
    const { submit, user } = setup({ initialValue: '0000111122223333' });
    const field = screen.getByLabelText('Hush Key digits 5 to 8');
    await user.clear(field);
    await user.type(field, '0042');
    await user.click(screen.getByRole('button', { name: 'Sign in' }));
    expect(submit).toHaveBeenCalledExactlyOnceWith('0000004222223333');
  });
  it('rejects an incomplete multi-group paste without losing the existing key', async () => {
    const { user } = setup({ initialValue: '0000111122223333' });
    await user.click(screen.getByLabelText('Hush Key digits 5 to 8'));
    await user.paste('5555 6666');
    expect(screen.getByRole('alert')).toHaveTextContent('Paste all 16 digits');
    expect(screen.getByLabelText('Hush Key digits 1 to 4')).toHaveValue('0000');
    expect(screen.getByLabelText('Hush Key digits 5 to 8')).toHaveValue('1111');
    expect(screen.getByLabelText('Hush Key digits 9 to 12')).toHaveValue(
      '2222',
    );
    expect(screen.getByLabelText('Hush Key digits 13 to 16')).toHaveValue(
      '3333',
    );
    await user.paste('4444 5555 6666 7777');
    expect(screen.getByRole('alert')).toBeEmptyDOMElement();
    expect(screen.getByLabelText('Hush Key digits 1 to 4')).toHaveValue('4444');
    expect(screen.getByLabelText('Hush Key digits 13 to 16')).toHaveValue(
      '7777',
    );
  });
});
