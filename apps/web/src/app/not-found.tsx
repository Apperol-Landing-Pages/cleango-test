import { Container } from '@/components/layout/container/container';
import { LinkButton } from '@/components/ui/button/button';

export default function NotFound() {
  return (
    <main id="main-content" tabIndex={-1}>
      <Container>
        <section
          style={{
            paddingBlock: 'var(--space-22)',
            display: 'grid',
            gap: 'var(--space-6)',
            justifyItems: 'start',
          }}
        >
          <h1>Page not found</h1>
          <p>This page is unavailable. You can return to the home page.</p>
          <LinkButton href="/">Back to home</LinkButton>
        </section>
      </Container>
    </main>
  );
}
