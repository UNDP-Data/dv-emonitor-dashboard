import { Button } from '@undp/design-system-react/Button';
import { Grid, GridItem } from '@undp/design-system-react/Grid';
import { Spacer } from '@undp/design-system-react/Spacer';
import { H5, P } from '@undp/design-system-react/Typography';
import { PROJECT_CARDS } from '@/constants';
import { ConditionalCard } from './ConditionalCard';

export function ProjectCards() {
  return (
    <Grid noOfCol={{ sm: 1, md: 2, lg: 4 }}>
      {PROJECT_CARDS.map((card) => (
        <GridItem noOfColSpan={1} key={card.id}>
          <ConditionalCard projectId={card.url ? card.id : undefined}>
            <div className='group flex h-full min-h-60 flex-col bg-surface px-6 py-8 hover:bg-surface-hover'>
              <H5 marginBottom='none'>{card.title}</H5>
              <Spacer size='xl' />
              <P size='lg' marginBottom='none' className='line-clamp-3 grow'>
                {card.text}
              </P>
              <Spacer size='xl' />
              {card.url ? (
                <Button variant='link' padding='none' endIcon='arrow-2' className='w-fit'>
                  Read more
                </Button>
              ) : null}
            </div>
          </ConditionalCard>
        </GridItem>
      ))}
    </Grid>
  );
}
