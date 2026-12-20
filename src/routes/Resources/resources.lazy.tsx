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

const reports = [
  {
    title: 'Observatorio – Servicio Electoral de Chile',
    url: 'https://www.servel.cl/observatorio/',
  },
  {
    title:
      'Segundo reporte del monitoreo y análisis de las violencias contra las mujeres en razón de género en el ámbito digital en México',
    url: 'https://mexico.un.org/es/327548-segundo-reporte-del-monitoreo-y-an%C3%A1lisis-de-las-violencias-contra-las-mujeres-en-raz%C3%B3n-de',
  },
  {
    title:
      'Primer reporte del monitoreo y análisis de las violencias contra las mujeres en razón de género en el ámbito digital en México',
    url: 'https://mexico.un.org/es/327354-primer-reporte-del-monitoreo-y-an%C3%A1lisis-de-las-violencias-contra-las-mujeres-en-raz%C3%B3n-de',
  },
  {
    title: 'Segundo Informe del Monitoreo de la Conversación Digital en Colombia.',
    url: 'https://moe.org.co/segundo-informe-del-monitoreo-de-la-conversacion-digital-en-colombia/',
  },
  {
    title: 'Informe del Monitoreo de la Conversación Digital en Colombia',
    url: 'https://moe.org.co/informe-del-monitoreo-de-la-conversacion-digital-en-colombia/',
  },
  {
    title: 'eMonitor+ - Chekiá',
    url: 'https://chekia.unitec.edu/emonitor/',
  },
  {
    title: 'Transparencia Perú - Democracia y Participación Ciudadana',
    url: 'https://www.transparencia.org.pe/publicaciones/#emonitor',
  },
  {
    title: 'eMonitor+ Report: The Independent Election Commission',
    url: 'https://www.undp.org/jordan/publications/emonitor-report-independent-election-commission',
  },
  {
    title:
      'Understanding Social Tensions in Moldova: An Expert Assessment of Community Dynamics Wave II',
    url: 'https://www.undp.org/moldova/publications/understanding-social-tensions-moldova-expert-assessment-community-dynamics-wave-ii',
  },
];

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
        {reports.map((card) => (
          <GridItem key={`${card.title}`}>
            <ResourceCardEl url={card.url} text={card.title} />
          </GridItem>
        ))}
      </Grid>
    </Section>
  );
}

export const Route = createLazyRoute('/resources')({
  component: Resource,
});
