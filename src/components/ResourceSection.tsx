import { Grid, GridItem } from '@undp/design-system-react/Grid';
import { Spacer } from '@undp/design-system-react/Spacer';
import { P } from '@undp/design-system-react/Typography';
import { lazy, Suspense, useState } from 'react';
import ResourceCardEl from './ResourceCardEl';

const DropdownSelect = lazy(() =>
  import('@undp/design-system-react/DropdownSelect').then((m) => ({ default: m.DropdownSelect })),
);

export default function ResourceSection({
  resources,
}: {
  resources: {
    title: string;
    text?: string;
    header: string;
    url: string;
  }[];
}) {
  const [resourceCardCountryFilter, setResourceCardCountryFilter] = useState<
    undefined | { value: string; label: string }
  >(undefined);
  return (
    <>
      <div className='flex items-center justify-between gap-4'>
        <div>
          <P size='sm' marginBottom='2xs'>
            Filter by country
          </P>
          <Suspense fallback={<div className='h-12 w-full animate-pulse bg-surface' />}>
            <DropdownSelect
              variant='light'
              value={resourceCardCountryFilter}
              onChange={(v) => setResourceCardCountryFilter(v as { value: string; label: string })}
              options={[...new Set(resources.map((el) => el.header))].map((el) => ({
                value: el,
                label: el,
              }))}
              isSearchable={false}
              isClearable
              className='min-w-60'
            />
          </Suspense>
        </div>
        <P size='sm' className='hidden text-content-secondary md:block' marginBottom='none'>
          {
            resources.filter(
              (el) => !resourceCardCountryFilter || el.header === resourceCardCountryFilter?.value,
            ).length
          }{' '}
          resource(s)
        </P>
      </div>
      <Spacer size='3xl' />
      <Grid noOfCol={{ base: 1, sm: 2, md: 3 }}>
        {resources
          .filter(
            (el) => !resourceCardCountryFilter || el.header === resourceCardCountryFilter?.value,
          )
          .map((card) => (
            <GridItem key={`${card.title}_${card.text}`}>
              <ResourceCardEl
                url={card.url}
                title={card.title}
                text={card.text}
                header={card.header}
              />
            </GridItem>
          ))}
      </Grid>
    </>
  );
}
