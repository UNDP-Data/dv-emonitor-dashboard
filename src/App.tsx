import { Skeleton } from '@undp/design-system-react';
import { Badge } from '@undp/design-system-react/Badge';
import {
  Banner,
  BannerBody,
  BannerBodyContent,
  BannerBodySidebar,
} from '@undp/design-system-react/Banner';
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
import { H1, H2, H4, H6, P } from '@undp/design-system-react/Typography';
import { VizCarousel } from '@undp/design-system-react/VizCarousel';
import { lazy, Suspense, useState } from 'react';
import { ProjectCards } from './components/ProjectCards';
import ResourceCardEl from './components/ResourceCardEl';

const DotDensityMap = lazy(() =>
  import('@undp/data-viz/DotDensityMap').then((m) => ({ default: m.DotDensityMap })),
);

const DropdownSelect = lazy(() =>
  import('@undp/design-system-react/DropdownSelect').then((m) => ({ default: m.DropdownSelect })),
);

const projectData = [
  { lat: 1.0, long: 38.0, ise3: 'KEN', label: 'Kenya', projects: ['Defenders'] },
  {
    lat: -18.25,
    long: 35.0,
    ise3: 'MOZ',
    label: 'Mozambique',
    projects: ['Elections', 'Context analysis'],
  },
  { lat: 8.5, long: -11.5, ise3: 'SLE', label: 'Sierra Leone', projects: ['TFGBV'] },
  { lat: 1.0, long: 32.0, ise3: 'UGA', label: 'Uganda', projects: ['Defenders'] },
  { lat: -20.0, long: 30.0, ise3: 'ZWE', label: 'Zimbabwe', projects: ['Elections'] },
  { lat: 31.0, long: 36.0, ise3: 'JOR', label: 'Jordan', projects: ['Elections'] },
  { lat: 33.0, long: 44.0, ise3: 'IRQ', label: 'Iraq', projects: ['Defenders'] },
  { lat: 33.8333, long: 35.8333, ise3: 'LBN', label: 'Lebanon', projects: ['Elections'] },
  { lat: 25.0, long: 17.0, ise3: 'LBY', label: 'Libya', projects: ['Elections'] },
  { lat: 34.0, long: 9.0, ise3: 'TUN', label: 'Tunisia', projects: ['Elections'] },
  { lat: 24.0, long: 90.0, ise3: 'BGD', label: 'Bangladesh', projects: ['Elections'] },
  { lat: -5.0, long: 120.0, ise3: 'IDN', label: 'Indonesia', projects: ['Defenders'] },
  { lat: 3.25, long: 73.0, ise3: 'MDV', label: 'Maldives', projects: ['TFGBV'] },
  { lat: 28.0, long: 84.0, ise3: 'NPL', label: 'Nepal', projects: ['Elections'] },
  { lat: 30.0, long: 70.0, ise3: 'PAK', label: 'Pakistan', projects: ['Elections'] },
  {
    lat: 13.0,
    long: 122.0,
    ise3: 'PHL',
    label: 'Philippines',
    projects: ['Defenders', 'Elections'],
  },
  {
    lat: -17.0,
    long: -65.0,
    ise3: 'BOL',
    label: 'Bolivia',
    projects: ['Elections', 'Context analysis'],
  },
  { lat: -10.0, long: -55.0, ise3: 'BRA', label: 'Brazil', projects: ['TFGBV'] },
  { lat: -30.0, long: -71.0, ise3: 'CHL', label: 'Chile', projects: ['Elections'] },
  { lat: 4.0, long: -72.0, ise3: 'COL', label: 'Colombia', projects: ['TFGBV', 'Elections'] },
  { lat: 10.0, long: -84.0, ise3: 'CRI', label: 'Costa Rica', projects: ['Elections'] },
  { lat: -2.0, long: -77.5, ise3: 'ECU', label: 'Ecuador', projects: ['Elections'] },
  { lat: 15.5, long: -90.25, ise3: 'GTM', label: 'Guatemala', projects: ['Elections'] },
  { lat: 5.0, long: -59.0, ise3: 'GUY', label: 'Guyana', projects: ['Elections'] },
  { lat: 15.0, long: -86.5, ise3: 'HND', label: 'Honduras', projects: ['Elections'] },
  { lat: 23.0, long: -102.0, ise3: 'MEX', label: 'Mexico', projects: ['TFGBV'] },
  { lat: 9.0, long: -80.0, ise3: 'PAN', label: 'Panama', projects: ['Elections'] },
  { lat: -23.0, long: -58.0, ise3: 'PRY', label: 'Paraguay', projects: ['Elections'] },
  { lat: -10.0, long: -76.0, ise3: 'PER', label: 'Peru', projects: ['Elections'] },
  { lat: 8.0, long: -66.0, ise3: 'VEN', label: 'Venezuela', projects: ['Context analysis'] },
  { lat: 40.0, long: 45.0, ise3: 'ARM', label: 'Armenia', projects: ['Elections'] },
  { lat: 42.0, long: 43.5, ise3: 'GEO', label: 'Georgia', projects: ['Elections'] },
  { lat: 47.0, long: 29.0, ise3: 'MDA', label: 'Moldova', projects: ['Elections'] },
];

const featuredStories = [
  {
    title:
      'From Villars-sur-Ollon to Parliaments Around the World: A Vaudois Turns His Passion into a Tool for Democracy through UNDP',
    description:
      'Loïc Modoux helps parliaments navigate AI and strengthen democratic institutions.',
    url: 'https://www.undp.org/geneva/blog/villars-sur-ollon-parliaments-around-world-vaudois-turns-his-passion-tool-democracy-through-undp',
  },
  {
    title:
      'PNUD Chile acompaña el lanzamiento del Observatorio de Violencia Digital contra las Mujeres en Política del Servicio Electoral',
    description: 'UNDP shares eMonitor+ expertise with Chile’s new observatory.',
    url: 'https://www.undp.org/es/chile/noticias/pnud-chile-acompana-el-lanzamiento-del-observatorio-de-violencia-digital-contra-las-mujeres-en-politica-del-servicio-electoral',
  },
  {
    title: "Strengthening Women's Civil Society Environmental Influence for a Just, Green Future.",
    description:
      'Women’s organizations in five countries build skills to track online violence and have more say in climate decisions.',
    url: 'https://www.undp.org/kenya/news/strengthening-womens-civil-society-environmental-influence-just-green-future',
    size: 'lg',
  },
  {
    title: 'This time I voted for the new.',
    description: 'Inspired by the Gen Z movement, Swastika votes for the first time in Nepal.',
    url: 'https://www.undp.org/nepal/stories/time-i-voted-new',
  },
];

function App() {
  const [selectedProjectForMap, setSelectedProjectForMap] = useState<string>('All');
  return (
    <div className='flex flex-col antialiased'>
      <PageHeader
        className='h-auto px-0 sm:px-2 md:h-[calc(100vh-115px)]'
        backgroundImage='imgs/header_img.webp'
        contentMode='dark'
      >
        <PageHeaderContent className='max-w-full sm:max-w-[50%]'>
          <H1 size='sm' className='normal-case!' marginBottom='none'>
            eMonitor+
          </H1>
          <H4 marginBottom='none'>The UNDP-built tool for digital research and analysis</H4>
        </PageHeaderContent>
      </PageHeader>
      <section id='about'>
        <Banner
          backgroundColor='blue'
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
              <H4 className='mb-8!'>
                eMonitor+ is a UNDP built digital research and analysis tool designed to strengthen
                understanding of online trends and narratives related to elections and democratic
                governance. Leveraging artificial intelligence, structured data annotation, and
                global partnerships with digital platforms, the tool enables evidence-based
                decision-making across a wide range of topics, including risks to electoral
                integrity, hate speech, political violence, and context analysis.
              </H4>
              <H6>Learn more about the tool and its applications</H6>
            </BannerBodyContent>
          </BannerBody>
        </Banner>
      </section>
      <div className='relative'>
        <img
          className='absolute top-1 right-1 -z-1'
          src='/imgs/decoration_top_right.png'
          alt='decoration'
        />
        <Spacer size='8xl' />
        <section
          id='stats'
          className='mx-auto flex w-full max-w-[1920px] flex-col gap-6 px-4 sm:px-6 lg:px-8'
        >
          <H2 marginBottom='none'>Key stats</H2>
          <Grid gap='24px' noOfCol={{ base: 1, sm: 2, md: 4 }}>
            <GridItem noOfColSpan={{ base: 1, sm: 2 }}>
              <StatCard hoverColor='yellow' size='full' className='h-full'>
                <StatCardValue>18 million+</StatCardValue>
                <StatCardTitle>digital posts</StatCardTitle>
                <StatCardDescription>
                  analyzed in 2026 on a broad range of topics, including risks to electoral
                  integrity and TFGBV
                </StatCardDescription>
              </StatCard>
            </GridItem>
            <GridItem noOfColSpan={1}>
              <StatCard hoverColor='yellow' size='full' className='h-full'>
                <StatCardValue>140+</StatCardValue>
                <StatCardTitle>partner institutes</StatCardTitle>
                <StatCardDescription>
                  benefit from eMonitor+ insights and reporting, including public and private
                  institutions
                </StatCardDescription>
              </StatCard>
            </GridItem>
            <GridItem noOfColSpan={1}>
              <StatCard hoverColor='yellow' size='full' className='h-full'>
                <StatCardValue>3 000+</StatCardValue>
                <StatCardTitle>public officers, journalists, and other stakeholders</StatCardTitle>
                <StatCardDescription>
                  trained in the promotion of information integrity, backed with eMonitor+ learnings
                </StatCardDescription>
              </StatCard>
            </GridItem>
            <GridItem noOfColSpan={1}>
              <StatCard hoverColor='yellow' size='full' className='h-full'>
                <StatCardValue>800K+</StatCardValue>
                <StatCardTitle>registered voters</StatCardTitle>
                <StatCardDescription>
                  across +50 electoral processes benefitted from stronger information ecosystems
                  thanks to eMonitor+ insights
                </StatCardDescription>
              </StatCard>
            </GridItem>
            <GridItem noOfColSpan={1}>
              <StatCard hoverColor='yellow' size='full' className='h-full'>
                <StatCardValue>7</StatCardValue>
                <StatCardTitle>multi-model AI-processing features</StatCardTitle>
                <StatCardDescription>active in the latest release of eMonitor+</StatCardDescription>
              </StatCard>
            </GridItem>
            <GridItem noOfColSpan={{ base: 1, sm: 2 }}>
              <StatCard hoverColor='yellow' size='full' className='h-full'>
                <StatCardValue>35</StatCardValue>
                <StatCardTitle>countries</StatCardTitle>
                <StatCardDescription>
                  use eMonitor+ every day, to support evidence-based decision-making in Africa, the
                  Arab States, Europe, Latin America and the Caribbean, and the Pacific.
                </StatCardDescription>
              </StatCard>
            </GridItem>
          </Grid>
        </section>
        <Spacer size='8xl' />
        <section
          id='projects'
          className='mx-auto flex w-full max-w-[1920px] flex-col gap-6 px-4 sm:px-6 lg:px-8'
        >
          <H2 marginBottom='none'>Projects</H2>
          <ProjectCards />
        </section>
        <Spacer size='8xl' />
        <section id='quote' className='w-full bg-surface-xs'>
          <Spacer size='8xl' />
          <div className='mx-auto w-full max-w-[1920px] px-4 sm:px-6 lg:px-8'>
            <Grid noOfCol={{ base: 1, lg: 3 }}>
              <GridItem>
                <div className='flex items-start px-0 py-6 md:col-start-1 md:row-start-1 lg:px-12 lg:py-0'>
                  <H2 className='font-bold text-4xl lg:text-5xl'>Partner perspectives</H2>
                </div>
              </GridItem>
              <GridItem noOfColSpan={{ base: 1, md: 2 }}>
                <img src='/imgs/quoteIcon.png' alt='quote icon' />
                <Spacer size='2xl' />

                <VizCarousel
                  slideNo
                  classNames={{
                    content: 'w-full',
                    viz: 'hidden',
                  }}
                  slides={[
                    {
                      content: (
                        <div className='w-full'>
                          <H4 className='mb-5!'>
                            “UNDP’s eMonitor+ has strengthened our role in ensuring a more inclusive
                            and peaceful digital space in which democratic deliberation can happen.
                            Thanks to eMonitor+ data, SERVEL has been able to launch the Observatory
                            of Digital Violence against Women in Politics, which has become a key
                            initiative of our institution”
                          </H4>
                          <P className='text-content-secondary'>
                            <span className='font-bold text-secondary'>Karen Ahues</span>, Chief
                            Communications Officer, Electoral Service, Chile
                          </P>
                        </div>
                      ),
                      viz: <div className='hidden' />,
                    },
                    {
                      content: (
                        <div className='w-full'>
                          <H4 className='mb-5!'>
                            “In a highly volatile context, eMonitor+ allowed both the Electoral
                            Board and UNDP make agile decisions to protect electoral integrity and
                            mitigate conflict. It has become a core part of our electoral assistance
                            approach”
                          </H4>
                          <P className='text-content-secondary'>
                            <span className='font-bold text-secondary'>Andres del Castillo</span>,
                            Chief Technical Advisor, UNDP Bangladesh
                          </P>
                        </div>
                      ),
                      viz: <div className='hidden' />,
                    },
                    {
                      content: (
                        <div className='w-full'>
                          <H4 className='mb-5!'>
                            “As data policies shift across different digital platforms, research on
                            critical topics such as digital violence and disinformation becomes an
                            ever more expensive and difficult task. eMonitor+ democratizes this
                            information, and has helped us establish a joint research agenda across
                            13 universities – something we didn’t think could be achieved”
                          </H4>
                          <P className='text-content-secondary'>
                            <span className='font-bold text-secondary'>Mauro Marino</span>,
                            Principal Profesor, San Ignacio de Loyola University
                          </P>
                        </div>
                      ),
                      viz: <div className='hidden' />,
                    },
                  ]}
                />
              </GridItem>
            </Grid>
          </div>
          <Spacer size='8xl' />
        </section>
        <section id='map-viz' className='bg-[#14264C] p-4 text-content-reverse sm:p-6 lg:p-8'>
          <Spacer size='8xl' />
          <div className='mx-auto w-full max-w-[1920px]'>
            <H2 marginBottom='none' className='min-w-60 grow'>
              <span className='text-accent-teal'>eMonitor+</span> projects by country
            </H2>
            <Spacer size='base' />
            <P>
              eMonitor+ projects are active in {projectData.length} countries across five regions.
              Select a project type to see where it runs.
            </P>
            <div className='flex w-70 flex-col justify-between gap-2'>
              <P size='sm' marginBottom='none'>
                Filter by projects
              </P>
              <Suspense fallback={<div className='h-12 w-full animate-pulse bg-surface' />}>
                <DropdownSelect
                  options={[
                    {
                      label: 'All',
                      value: 'All',
                    },
                    ...[...new Set(projectData.flatMap((d) => d.projects))].map((el) => ({
                      label: el,
                      value: el,
                    })),
                  ]}
                  variant='light'
                  isClearable={false}
                  value={{
                    value: selectedProjectForMap,
                    label: selectedProjectForMap,
                  }}
                  classNames={{ menu: () => 'text-content-primary' }}
                  placeholder='All'
                  // biome-ignore lint/suspicious/noExplicitAny: <need to be fixed in the library
                  onChange={(value: any) => {
                    setSelectedProjectForMap(value.label);
                  }}
                />
              </Suspense>
            </div>
            <div className='h-[75vh] w-full'>
              <LazyMount>
                <Suspense fallback={<Skeleton />}>
                  <DotDensityMap
                    data={projectData
                      .filter(
                        (d) =>
                          selectedProjectForMap === 'All' ||
                          d.projects.includes(selectedProjectForMap),
                      )
                      .map((d) => ({
                        lat: d.lat,
                        long: d.long,
                        label: d.ise3,
                        data: {
                          projects: d.projects,
                          country: d.label,
                        },
                      }))}
                    mapNoDataColor='#2A3F6E'
                    colors='#8CCBF0'
                    showCostalBorder={false}
                    showUNBorder={false}
                    mapBorderWidth={0}
                    classNames={{ tooltip: 'p-0' }}
                    showLabels={false}
                    zoomInteraction='noZoom'
                    footNote=''
                    tooltip={(d) => (
                      <div className='w-60 bg-[#14264C] text-content-reverse'>
                        <div className='bg-[#2A3F6E] p-2 font-bold text-xs uppercase'>
                          {d.data.country}
                        </div>
                        <div className='w-full p-2'>
                          <div className='mb-2 text-xs'>Projects</div>
                          <div className='flex flex-wrap gap-2'>
                            {d.data.projects.map((el: string) => (
                              <Badge
                                key={el}
                                size='sm'
                                className='bg-[#8CCBF0]! font-semibold text-content-primary!'
                              >
                                {el}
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
          <Spacer size='8xl' />
        </section>
        <Spacer size='8xl' />
        <section id='featured-stories' className='px-4 sm:px-6 lg:px-8'>
          <div className='mx-auto max-w-[1920px]'>
            <Grid noOfCol={{ base: 1, md: 3 }}>
              <GridItem>
                <div className='flex items-start px-0 py-6 md:col-start-1 md:row-start-1 lg:px-12 lg:py-0'>
                  <H2 className='font-bold text-4xl lg:text-5xl'>Featured stories</H2>
                </div>
              </GridItem>
              <GridItem noOfColSpan={{ base: 1, md: 2 }}>
                <Grid noOfCol={{ base: 1, md: 2 }}>
                  {featuredStories.map((d) => (
                    <GridItem key={d.title} noOfColSpan={{ base: 1, md: 1 }}>
                      <ResourceCardEl url={d.url} text={d.description} title={d.title} />
                    </GridItem>
                  ))}
                </Grid>
              </GridItem>
            </Grid>
          </div>
        </section>
        <Spacer size='8xl' />
        <img
          className='absolute bottom-1 left-1 -z-1'
          src='/imgs/decoration_bottom_left.png'
          alt='decoration'
        />
      </div>
    </div>
  );
}

export default App;
