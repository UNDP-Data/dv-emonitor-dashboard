import { createLazyRoute } from '@tanstack/react-router';
import { GridItem } from '@undp/design-system-react';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@undp/design-system-react/Breadcrumb';
import { Grid } from '@undp/design-system-react/Grid';
import { Spacer } from '@undp/design-system-react/Spacer';
import { A, H1, H5, P } from '@undp/design-system-react/Typography';
import { Section } from '@/components/Section';

export function About() {
  return (
    <Section className='py-16'>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href='/'>Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>About</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <Spacer size='4xl' />
      <H1 size='sm' marginBottom='none'>
        About
      </H1>
      <Spacer size='3xl' />
      <Grid noOfCol={{ base: 1, md: 3, lg: 4 }}>
        <GridItem noOfColSpan={{ base: 1, md: 2, lg: 3 }}>
          <P>
            <A href='#' target='_blank'>
              eMonitor+
            </A>{' '}
            is a UNDP built digital research and monitoring tool designed to strengthen
            understanding of online discourse related to elections and democratic governance.
            Leveraging artificial intelligence, structured data annotation, and global partnerships
            with digital platforms, the tool enables electoral authorities, researchers, and civil
            society to analyze trends in electoral disinformation, hate speech, and gender-based
            violence online.
            <br />
            <br />
            In 2026, eMonitor+ experienced its fastest expansion since inception, expanding to more
            than 35 countries worldwide and consolidating its role as a scalable global public good.
            This growth reflects increasing demand from electoral management bodies and partners for
            shared analytical infrastructure capable of responding to complex digital risks.
            <br />
            <br />
            The tool’s basic functions are adaptable to diverse political, linguistic, and
            technological contexts, which establishes it as a flexible public good at the service of
            diverse stakeholders at national, regional, and global levels. Because of this, the tool
            has been implemented across a wide range of context, including{' '}
            <A href='#' target='_blank'>
              mapping risks to electoral integrity
            </A>
            ;{' '}
            <A href='#' target='_blank'>
              indetifying and strengthening responses to TFGBV
            </A>
            ;{' '}
            <A href='#' target='_blank'>
              protectiong women environmental human rights defenders
            </A>
            ; and supporting public and{' '}
            <A href='#' target='_blank'>
              UN institutions perform agile context analysis for decision-making
            </A>
            .
          </P>
        </GridItem>
        <GridItem noOfColSpan={1}>
          <div className='bg-surface px-6 py-8'>
            <H5 weight='bold'>Contact</H5>
            <P marginBottom='sm'>Name</P>
            <P marginBottom='sm'>Role</P>
            <A href='mailto:example@undp.org' target='_blank'>
              email
            </A>
          </div>
        </GridItem>
      </Grid>
    </Section>
  );
}

export const Route = createLazyRoute('/about')({
  component: About,
});
