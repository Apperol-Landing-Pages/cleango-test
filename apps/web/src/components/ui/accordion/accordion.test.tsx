import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import { Accordion } from './accordion';

it('opens with the keyboard and moves focus between question triggers', async () => {
  const user = userEvent.setup();
  render(
    <Accordion
      items={[
        { id: 'one', title: 'First question', content: 'First answer' },
        { id: 'two', title: 'Second question', content: 'Second answer' },
      ]}
    />,
  );
  await user.tab();
  await user.keyboard('{Enter}');
  expect(
    screen.getByRole('button', { name: 'First question' }),
  ).toHaveAttribute('aria-expanded', 'true');
  expect(screen.getByText('First answer')).toBeVisible();
  await user.keyboard('{ArrowDown}');
  expect(screen.getByRole('button', { name: 'Second question' })).toHaveFocus();
});
