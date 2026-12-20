import { Skeleton } from '@undp/design-system-react';
import { Badge } from '@undp/design-system-react/Badge';
import {
  Banner,
  BannerBody,
  BannerBodyContent,
  BannerBodySidebar,
} from '@undp/design-system-react/Banner';
import { Button } from '@undp/design-system-react/Button';
import {
  FeaturedCard,
  FeaturedCardFooter,
  FeaturedCardTitle,
} from '@undp/design-system-react/FeaturedCard';
import { Grid, GridItem } from '@undp/design-system-react/Grid';
import { LazyMount } from '@undp/design-system-react/LazyMount';
import { PageHeader, PageHeaderContent } from '@undp/design-system-react/PageHeader';
import { Spacer } from '@undp/design-system-react/Spacer';
import {
  StatCard,
  StatCardDescription,
  StatCardTitle,
  StatCardValue,
} from '@undp/design-system-react/StatCard';
import { Blockquote, H1, H2, H4, H5, P } from '@undp/design-system-react/Typography';
import { lazy, Suspense, useState } from 'react';
import { ProjectCards } from './components/ProjectCards';
import { PROJECT_CARDS } from './constants';

const DotDensityMap = lazy(() =>
  import('@undp/data-viz/DotDensityMap').then((m) => ({ default: m.DotDensityMap })),
);

const DropdownSelect = lazy(() =>
  import('@undp/design-system-react/DropdownSelect').then((m) => ({ default: m.DropdownSelect })),
);

const ProjectData = [
  { lat: 1.0, long: 38.0, ise3: 'KEN', label: 'Kenya', projects: ['defenders'] },
  {
    lat: -18.25,
    long: 35.0,
    ise3: 'MOZ',
    label: 'Mozambique',
    projects: ['elections', 'contextAnalysis'],
  },
  { lat: 8.5, long: -11.5, ise3: 'SLE', label: 'Sierra Leone', projects: ['tfgbv'] },
  { lat: 1.0, long: 32.0, ise3: 'UGA', label: 'Uganda', projects: ['defenders'] },
  { lat: -20.0, long: 30.0, ise3: 'ZWE', label: 'Zimbabwe', projects: ['elections'] },
  { lat: 31.0, long: 36.0, ise3: 'JOR', label: 'Jordan', projects: ['elections'] },
  { lat: 33.0, long: 44.0, ise3: 'IRQ', label: 'Iraq', projects: ['defenders'] },
  { lat: 33.8333, long: 35.8333, ise3: 'LBN', label: 'Lebanon', projects: ['elections'] },
  { lat: 25.0, long: 17.0, ise3: 'LBY', label: 'Libya', projects: ['elections'] },
  { lat: 34.0, long: 9.0, ise3: 'TUN', label: 'Tunisia', projects: ['elections'] },
  { lat: 24.0, long: 90.0, ise3: 'BGD', label: 'Bangladesh', projects: ['elections'] },
  { lat: -5.0, long: 120.0, ise3: 'IDN', label: 'Indonesia', projects: ['defenders'] },
  { lat: 3.25, long: 73.0, ise3: 'MDV', label: 'Maldives', projects: ['tfgbv'] },
  { lat: 28.0, long: 84.0, ise3: 'NPL', label: 'Nepal', projects: ['elections'] },
  { lat: 30.0, long: 70.0, ise3: 'PAK', label: 'Pakistan', projects: ['elections'] },
  {
    lat: 13.0,
    long: 122.0,
    ise3: 'PHL',
    label: 'Philippines',
    projects: ['defenders', 'elections'],
  },
  {
    lat: -17.0,
    long: -65.0,
    ise3: 'BOL',
    label: 'Bolivia',
    projects: ['elections', 'contextAnalysis'],
  },
  { lat: -10.0, long: -55.0, ise3: 'BRA', label: 'Brazil', projects: ['tfgbv'] },
  { lat: -30.0, long: -71.0, ise3: 'CHL', label: 'Chile', projects: ['elections'] },
  { lat: 4.0, long: -72.0, ise3: 'COL', label: 'Colombia', projects: ['tfgbv', 'elections'] },
  { lat: 10.0, long: -84.0, ise3: 'CRI', label: 'Costa Rica', projects: ['elections'] },
  { lat: -2.0, long: -77.5, ise3: 'ECU', label: 'Ecuador', projects: ['elections'] },
  { lat: 15.5, long: -90.25, ise3: 'GTM', label: 'Guatemala', projects: ['elections'] },
  { lat: 5.0, long: -59.0, ise3: 'GUY', label: 'Guyana', projects: ['elections'] },
  { lat: 15.0, long: -86.5, ise3: 'HND', label: 'Honduras', projects: ['elections'] },
  { lat: 23.0, long: -102.0, ise3: 'MEX', label: 'Mexico', projects: ['tfgbv'] },
  { lat: 9.0, long: -80.0, ise3: 'PAN', label: 'Panama', projects: ['elections'] },
  { lat: -23.0, long: -58.0, ise3: 'PRY', label: 'Paraguay', projects: ['elections'] },
  { lat: -10.0, long: -76.0, ise3: 'PER', label: 'Peru', projects: ['elections'] },
  { lat: 8.0, long: -66.0, ise3: 'VEN', label: 'Venezuela', projects: ['contextAnalysis'] },
  { lat: 40.0, long: 45.0, ise3: 'ARM', label: 'Armenia', projects: ['elections'] },
  { lat: 42.0, long: 43.5, ise3: 'GEO', label: 'Georgia', projects: ['elections'] },
  { lat: 47.0, long: 29.0, ise3: 'MDA', label: 'Moldova', projects: ['elections'] },
];

const featuredStories = [
  {
    title:
      'From Villars-sur-Ollon to Parliaments Around the World: A Vaudois Turns His Passion into a Tool for Democracy through UNDP',
    url: 'https://www.undp.org/geneva/blog/villars-sur-ollon-parliaments-around-world-vaudois-turns-his-passion-tool-democracy-through-undp',
  },
  {
    title:
      'PNUD Chile acompaña el lanzamiento del Observatorio de Violencia Digital contra las Mujeres en Política del Servicio Electoral',
    url: 'https://www.undp.org/es/chile/noticias/pnud-chile-acompana-el-lanzamiento-del-observatorio-de-violencia-digital-contra-las-mujeres-en-politica-del-servicio-electoral',
  },
  {
    title: "Strengthening Women's Civil Society Environmental Influence for a Just, Green Future.",
    url: 'https://www.undp.org/kenya/news/strengthening-womens-civil-society-environmental-influence-just-green-future',
    size: 'lg',
  },
  {
    title: 'This time I voted for the new.',
    url: 'https://www.undp.org/nepal/stories/time-i-voted-new',
  },
];

const projectLabels = {
  elections: 'Elections',
  defenders: 'Defenders',
  tfgbv: 'TFGBV',
  contextAnalysis: 'Context analysis',
};

function App() {
  const [selectedProjectForMap, setSelectedProjectForMap] = useState<{
    label: string;
    value: string;
  } | null>(null);
  return (
    <div className='flex flex-col antialiased'>
      <PageHeader
        className='h-auto px-0 sm:px-2 md:h-[calc(100vh-115px)]'
        backgroundImage='imgs/header_img.webp'
        contentMode='dark'
      >
        <PageHeaderContent className='max-w-full sm:max-w-[50%]'>
          <H5>eMonitor+</H5>
          <H1 size='sm'>The UNDP-built tool for digital research and analysis</H1>
        </PageHeaderContent>
      </PageHeader>
      <section id='about'>
        <Banner
          backgroundColor='foreground'
          bodyGap='base'
          bodyMaxWidth='full'
          padding='none'
          sidebarWidth='base'
          className='px-4 py-16 sm:px-12 sm:py-24 lg:px-32 lg:py-60'
        >
          <BannerBody>
            <BannerBodySidebar>
              <H2>About</H2>
            </BannerBodySidebar>
            <BannerBodyContent>
              <H4>
                eMonitor+ is a UNDP built digital research and analysis tool designed to strengthen
                understanding of online trends and narratives related to elections and democratic
                governance. Leveraging artificial intelligence, structured data annotation, and
                global partnerships with digital platforms, the tool enables evidence-based
                decision-making across a wide range of topics, including risks to electoral
                integrity, hate speech, political violence, and context analysis.
                <br />
                <br />
                Learn more about the tool and its applications
              </H4>
            </BannerBodyContent>
          </BannerBody>
        </Banner>
      </section>
      <Spacer size='8xl' />
      <section
        id='stats'
        className='mx-auto flex w-full max-w-[1920px] flex-col gap-10 px-4 sm:px-6 lg:px-8'
      >
        <H2>Key stats</H2>
        <Grid gap='24px' noOfCol={{ base: 1, sm: 2, md: 4 }}>
          <GridItem noOfColSpan={{ base: 1, sm: 2 }}>
            <StatCard hoverColor='yellow' className='h-full'>
              <StatCardValue>18 million+</StatCardValue>
              <StatCardTitle>digital posts</StatCardTitle>
              <StatCardDescription>
                analyzed in 2026 on a broad range of topics, including risks to electoral integrity
                and TFGBV
              </StatCardDescription>
            </StatCard>
          </GridItem>
          <GridItem noOfColSpan={1}>
            <StatCard hoverColor='yellow'>
              <StatCardValue>35</StatCardValue>
              <StatCardTitle>countries</StatCardTitle>
              <StatCardDescription>
                use eMonitor+ every day, to support evidence-based decision-making in Africa, the
                Arab States, Europe, Latin America and the Caribbean, and the Pacific.
              </StatCardDescription>
            </StatCard>
          </GridItem>
          <GridItem noOfColSpan={1}>
            <StatCard hoverColor='yellow' className='h-full'>
              <StatCardValue>140+</StatCardValue>
              <StatCardTitle>partner institutes</StatCardTitle>
              <StatCardDescription>
                benefit from eMonitor+ insights and reporting, including public and private
                institutions
              </StatCardDescription>
            </StatCard>
          </GridItem>
          <GridItem noOfColSpan={1}>
            <StatCard hoverColor='yellow' className='h-full'>
              <StatCardValue>3 000+</StatCardValue>
              <StatCardTitle>public officers, journalists, and other stakeholders</StatCardTitle>
              <StatCardDescription>
                trained in the promotion of information integrity, backed with eMonitor+ learnings
              </StatCardDescription>
            </StatCard>
          </GridItem>
          <GridItem noOfColSpan={1}>
            <StatCard hoverColor='yellow' className='h-full'>
              <StatCardValue>800 000+</StatCardValue>
              <StatCardTitle>registered voters</StatCardTitle>
              <StatCardDescription>
                across +50 electoral processes benefitted from stronger information ecosystems
                thanks to eMonitor+ insights
              </StatCardDescription>
            </StatCard>
          </GridItem>
          <GridItem noOfColSpan={{ base: 1, sm: 2 }}>
            <StatCard hoverColor='yellow' size='full' className='h-full'>
              <StatCardValue>7</StatCardValue>
              <StatCardTitle>multi-model AI-processing features</StatCardTitle>
              <StatCardDescription>active in the latest release of eMonitor+</StatCardDescription>
            </StatCard>
          </GridItem>
        </Grid>
      </section>
      <Spacer size='8xl' />
      <section
        id='projects'
        className='mx-auto flex w-full max-w-[1920px] flex-col gap-10 px-4 sm:px-6 lg:px-8'
      >
        <H2>Projects</H2>
        <ProjectCards />
      </section>
      <Spacer size='8xl' />
      <section
        id='quote'
        className='flex w-3/4 flex-col gap-10 bg-accent-yellow px-4 py-20 sm:px-6 lg:px-20'
      >
        <H4>
          “UNDP’s eMonitor+ has strengthened our role in ensuring a more inclusive and peaceful
          digital space in which democratic deliberation can happen. Thanks to eMonitor+ data,
          SERVEL has been able to launch the Observatory of Digital Violence against Women in
          Politics, which has become a key initiative of our institution”
        </H4>
        <Blockquote>
          — Karen Ahues, Chief Communications Officer, Electoral Service, Chile
        </Blockquote>
      </section>
      <Spacer size='8xl' />
      <section id='map-viz' className='bg-primary-gray-300 p-4 sm:p-6 lg:p-8'>
        <div className='mx-auto w-full max-w-[1920px]'>
          <div className='mb-8 flex grow flex-wrap items-end justify-between gap-4'>
            <H2 marginBottom='none' className='min-w-60 grow'>
              Projects by countries
            </H2>
            <div className='flex w-70 flex-col justify-between gap-2'>
              <P size='sm' marginBottom='none'>
                Filter by projects
              </P>
              <Suspense fallback={<div className='h-12 w-full animate-pulse bg-surface' />}>
                <DropdownSelect
                  className='w-full'
                  options={PROJECT_CARDS.map((card) => ({
                    label: card.title,
                    value: card.id,
                  }))}
                  variant='light'
                  isClearable
                  placeholder='All projects'
                  // biome-ignore lint/suspicious/noExplicitAny: <need to be fixed in the library
                  onChange={(value: any) => {
                    setSelectedProjectForMap(value);
                  }}
                />
              </Suspense>
            </div>
          </div>
          <div className='h-[75vh] w-full'>
            <LazyMount>
              <Suspense fallback={<Skeleton />}>
                <DotDensityMap
                  data={ProjectData.filter(
                    (d) =>
                      !selectedProjectForMap || d.projects.includes(selectedProjectForMap.value),
                  ).map((d) => ({
                    lat: d.lat,
                    long: d.long,
                    label: d.ise3,
                    data: {
                      projects: d.projects,
                      country: d.label,
                    },
                  }))}
                  showCostalBorder
                  classNames={{ tooltip: 'p-0' }}
                  showLabels={innerWidth > 620}
                  tooltip={(d) => (
                    <div className='w-60 border border-surface bg-background'>
                      <div className='bg-surface p-2 font-bold text-xs uppercase'>
                        {d.data.country}
                      </div>
                      <div className='w-full p-2'>
                        <div className='mb-2 text-xs uppercase'>Projects</div>
                        <div className='flex flex-wrap gap-2'>
                          {d.data.projects.map((el: string) => (
                            <Badge color='surface-sm' key={el} size='sm'>
                              {projectLabels[el as keyof typeof projectLabels]}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                />
              </Suspense>
            </LazyMount>
          </div>
        </div>
      </section>
      <Spacer size='8xl' />
      <section id='featured-stories' className='px-4 sm:px-6 lg:px-8'>
        <div className='mx-auto max-w-[1920px]'>
          <Grid noOfCol={{ base: 1, md: 3 }}>
            <GridItem>
              <div className='flex items-start p-8 md:col-start-1 md:row-start-1 md:p-12'>
                <H2 className='font-bold md:text-5xl'>
                  Featured
                  <br />
                  stories
                </H2>
              </div>
            </GridItem>
            {featuredStories.map((d) => (
              <GridItem key={d.title} noOfColSpan={d.size === 'lg' ? { base: 1, md: 2 } : 1}>
                <a target='_blank' href={d.url} rel='noopener'>
                  <FeaturedCard
                    backgroundColor='surface'
                    size='full'
                    className='min-h-100 md:col-start-2 md:row-start-1'
                  >
                    <FeaturedCardTitle>{d.title}</FeaturedCardTitle>
                    <Spacer size='2xl' />
                    <FeaturedCardFooter>
                      <Button padding='none' variant='link'>
                        Read more
                      </Button>
                    </FeaturedCardFooter>
                  </FeaturedCard>
                </a>
              </GridItem>
            ))}
          </Grid>
        </div>
      </section>
      <Spacer size='8xl' />
    </div>
  );
}

export default App;
