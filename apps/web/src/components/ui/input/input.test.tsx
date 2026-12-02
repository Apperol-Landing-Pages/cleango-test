import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import { FormField } from './input';

it('associates labels, hints and errors with their input', async () => {
  render(
    <FormField
      id="contact"
      label="Email"
      hint="For a reply"
      error="Enter a valid email"
    />,
  );
  const input = screen.getByRole('textbox', { name: 'Email' });
  await userEvent.click(screen.getByText('Email'));
  expect(input).toHaveFocus();
  expect(input).toHaveAttribute('aria-invalid', 'true');
  expect(input).toHaveAccessibleDescription('For a reply Enter a valid email');
});
