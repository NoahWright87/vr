import { Layout, Container, Heading, Text, Link } from '@noahwright/design';
import { SiteHeader, SiteFooter } from './SiteChrome.jsx';
import { COPY } from './content/copy.js';

export function About() {
  return (
    <Layout header={<SiteHeader />} footer={<SiteFooter />}>
      <Container padding="xl" alignItems="center" itemSpacing="sm">
        <Heading level={1} align="center" gradient eyebrow={COPY.about.eyebrow.text}>
          {COPY.about.heading.text}
        </Heading>
        <Text align="center" tone="muted" balance>
          {COPY.about.intro.text}
        </Text>
        <Text align="center" tone="muted">
          {COPY.about.moreProjects.text}{' '}
          <Link href="https://noahwright.dev" isExternal>
            noahwright.dev
          </Link>
          .
        </Text>
      </Container>
    </Layout>
  );
}
