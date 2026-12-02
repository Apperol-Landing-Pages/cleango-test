'use client';

import {
  useRef,
  type ComponentProps,
  type ReactElement,
  type ReactNode,
  type RefObject,
} from 'react';
import * as Primitive from '@radix-ui/react-dialog';
import CloseIcon from '@/icons/generated/CloseIcon';
import { cx } from '@/lib/class-names';
import { IconButton } from '../button/button';
import { useTheme } from '../theme/theme';
import styles from './dialog.module.css';

type DialogProps = Omit<ComponentProps<typeof Primitive.Root>, 'children'> & {
  trigger?: ReactElement;
  title: string;
  description: string;
  children: ReactNode;
  closeLabel?: string;
  onOpenAutoFocus?: ComponentProps<typeof Primitive.Content>['onOpenAutoFocus'];
  onCloseAutoFocus?: ComponentProps<
    typeof Primitive.Content
  >['onCloseAutoFocus'];
  busy?: boolean;
  initialFocusRef?: RefObject<HTMLElement | null>;
  appearance?:
    'default' | 'account-confirm' | 'account-detail' | 'account-menu';
  headingContent?: ReactNode;
  leadingIcon?: ReactNode;
  hideMobileClose?: boolean;
  size?: 'default' | 'phone' | 'card';
};

export function Dialog({
  trigger,
  title,
  description,
  children,
  closeLabel = 'Close dialog',
  onOpenAutoFocus,
  onCloseAutoFocus,
  busy = false,
  initialFocusRef,
  appearance = 'default',
  headingContent,
  leadingIcon,
  hideMobileClose = false,
  size = 'default',
  ...rootProps
}: DialogProps) {
  const theme = useTheme();
  const contentRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  return (
    <Primitive.Root {...rootProps}>
      {trigger && <Primitive.Trigger asChild>{trigger}</Primitive.Trigger>}
      <Primitive.Portal>
        <Primitive.Overlay data-theme={theme} className={styles.overlay} />
        <Primitive.Content
          ref={contentRef}
          data-theme={theme}
          className={cx(styles.dialog, styles[appearance])}
          data-size={size}
          data-hide-mobile-close={hideMobileClose || undefined}
          onOpenAutoFocus={(event) => {
            onOpenAutoFocus?.(event);
            if (event.defaultPrevented) return;
            const content = contentRef.current;
            // Keep the beginning of long sheets visible; a bottom action would scroll it away.
            if (content && content.scrollHeight > content.clientHeight) {
              event.preventDefault();
              content.scrollTop = 0;
              titleRef.current?.focus({ preventScroll: true });
            } else if (initialFocusRef?.current) {
              event.preventDefault();
              initialFocusRef.current.focus({ preventScroll: true });
            }
          }}
          onCloseAutoFocus={onCloseAutoFocus}
          onEscapeKeyDown={(event) => {
            if (busy) event.preventDefault();
          }}
          onInteractOutside={(event) => {
            if (busy) event.preventDefault();
          }}
          aria-busy={busy || undefined}
        >
          {appearance !== 'default' && appearance !== 'account-menu' && (
            <div className={styles.handle} aria-hidden="true" />
          )}
          {appearance !== 'default' && (
            <div className={styles.topRow}>
              {headingContent}
              {leadingIcon && (
                <span className={styles.leadingIcon}>{leadingIcon}</span>
              )}
            </div>
          )}
          <div className={styles.header}>
            <Primitive.Title
              ref={titleRef}
              tabIndex={-1}
              className={
                appearance === 'account-menu' ? 'sr-only' : styles.title
              }
            >
              {title}
            </Primitive.Title>
            <Primitive.Close asChild>
              <IconButton
                className={styles.close}
                variant="ghost"
                label={closeLabel}
                disabled={busy}
              >
                <CloseIcon />
              </IconButton>
            </Primitive.Close>
          </div>
          <Primitive.Description
            className={
              appearance === 'account-menu' ? 'sr-only' : styles.description
            }
          >
            {description}
          </Primitive.Description>
          <div className={styles.body}>{children}</div>
        </Primitive.Content>
      </Primitive.Portal>
    </Primitive.Root>
  );
}
