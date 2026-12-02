import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Button, IconButton } from './button';

describe('Button', () => {
  it('blocks repeat actions while pending and retains its name', async () => {
    const onClick = vi.fn();
    render(
      <Button pending onClick={onClick}>
        Continue
      </Button>,
    );
    const button = screen.getByRole('button', { name: 'Continue' });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
    await userEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });
  it('does not submit a surrounding form by default', () => {
    render(<Button>Open options</Button>);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
  });
  it('requires an accessible label for an icon action', () => {
    render(
      <IconButton label="Copy example">
        <span aria-hidden="true">+</span>
      </IconButton>,
    );
    expect(screen.getByRole('button', { name: 'Copy example' })).toBeVisible();
  });
});
