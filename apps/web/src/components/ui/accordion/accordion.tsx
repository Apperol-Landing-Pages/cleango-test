'use client';

import type { ReactNode } from 'react';
import * as Primitive from '@radix-ui/react-accordion';
import ChevronDownIcon from '@/icons/generated/ChevronDownIcon';
import styles from './accordion.module.css';

export type AccordionItem = {
  id: string;
  title: string;
  content: ReactNode;
  disabled?: boolean;
};

export function Accordion({
  items,
  defaultValue,
}: {
  items: readonly AccordionItem[];
  defaultValue?: string;
}) {
  return (
    <Primitive.Root type="single" collapsible defaultValue={defaultValue ?? ''}>
      {items.map((item) => (
        <Primitive.Item
          key={item.id}
          value={item.id}
          disabled={item.disabled ?? false}
          className={styles.item}
        >
          <Primitive.Header className={styles.heading}>
            <Primitive.Trigger className={styles.trigger}>
              {item.title}
              <ChevronDownIcon className={styles.icon} />
            </Primitive.Trigger>
          </Primitive.Header>
          <Primitive.Content className={styles.content}>
            <div className={styles.answer}>{item.content}</div>
          </Primitive.Content>
        </Primitive.Item>
      ))}
    </Primitive.Root>
  );
}
