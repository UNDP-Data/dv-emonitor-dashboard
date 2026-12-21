import { createLazyRoute } from '@tanstack/react-router';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@undp/design-system-react/Breadcrumb';
import { Spacer } from '@undp/design-system-react/Spacer';
import { H1 } from '@undp/design-system-react/Typography';
import ResourceSection from '@/components/ResourceSection';
import { Section } from '@/components/Section';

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
      <ResourceSection
        resources={[
          {
            title: 'Observatory on Digital Violence against Women in Politics',
            header: 'Chile',
            url: 'https://www.servel.cl/observatorio/',
          },
          {
            title: 'Digital Violence against Women in Mexico: Second Monitoring Report',
            header: 'Mexico',
            url: 'https://mexico.un.org/es/327548-segundo-reporte-del-monitoreo-y-an%C3%A1lisis-de-las-violencias-contra-las-mujeres-en-raz%C3%B3n-de',
          },
          {
            title: 'Digital Violence against Women in Mexico: First Monitoring Report',
            header: 'Mexico',
            url: 'https://mexico.un.org/es/327354-primer-reporte-del-monitoreo-y-an%C3%A1lisis-de-las-violencias-contra-las-mujeres-en-raz%C3%B3n-de',
          },
          {
            title: 'Monitoring Online Political Discourse in Colombia: Second Report',
            header: 'Columbia',
            url: 'https://moe.org.co/segundo-informe-del-monitoreo-de-la-conversacion-digital-en-colombia/',
          },
          {
            title: 'Monitoring Online Political Discourse in Colombia: First Report',
            header: 'Columbia',
            url: 'https://moe.org.co/informe-del-monitoreo-de-la-conversacion-digital-en-colombia/',
          },
          {
            title: 'eMonitor+ Honduras: Monitoring Toxic and Hateful Online Content',
            header: 'Honduras',
            url: 'https://chekia.unitec.edu/emonitor/',
          },
          {
            title:
              'eMonitor+ Peru: Reports on Digital Political Discourse and Gender-Based Violence',
            header: 'Peru',
            url: 'https://www.transparencia.org.pe/publicaciones/#emonitor',
          },
          {
            title: 'Monitoring Digital Violence in Jordan’s 2024 Parliamentary Elections',
            header: 'Jordan',
            url: 'https://www.undp.org/jordan/publications/emonitor-report-independent-election-commission',
          },
          {
            title: 'Social Tensions and Community Dynamics in Moldova: 2025 Assessment',
            header: 'Moldova',
            url: 'https://www.undp.org/moldova/publications/understanding-social-tensions-moldova-expert-assessment-community-dynamics-wave-ii',
          },
        ]}
      />
    </Section>
  );
}

export const Route = createLazyRoute('/resources')({
  component: Resource,
});
