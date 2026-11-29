import { createLazyRoute } from '@tanstack/react-router';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@undp/design-system-react/Breadcrumb';
import { Grid, GridItem } from '@undp/design-system-react/Grid';
import { Spacer } from '@undp/design-system-react/Spacer';
import { H1 } from '@undp/design-system-react/Typography';
import ResourceCardEl from '@/components/ResourceCardEl';
import { Section } from '@/components/Section';
import { DEFENDER_RESOURCES } from '@/constants';

export function Resource() {
  return (
    <Section className='py-16'>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href='/'>Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Resources</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <Spacer size='4xl' />
      <H1 size='sm' marginBottom='none'>
        Resources
      </H1>
      <Spacer size='3xl' />
      <Grid noOfCol={{ base: 1, sm: 2, md: 3 }}>
        {DEFENDER_RESOURCES.map((card) => (
          <GridItem key={`${card.title}_${card.text}`}>
            <ResourceCardEl url={card.url} title={card.title} text={card.text} />
          </GridItem>
        ))}
      </Grid>
    </Section>
  );
}

export const Route = createLazyRoute('/resources')({
  component: Resource,
});
