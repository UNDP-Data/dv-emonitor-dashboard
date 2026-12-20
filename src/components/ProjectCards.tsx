import { Button } from '@undp/design-system-react/Button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardImage,
  CardTitle,
} from '@undp/design-system-react/Card';
import { Grid, GridItem } from '@undp/design-system-react/Grid';
import { PROJECT_CARDS } from '@/constants';
import { ConditionalCard } from './ConditionalCard';

export function ProjectCards() {
  return (
    <Grid noOfCol={{ sm: 1, md: 2, lg: 4 }}>
      {PROJECT_CARDS.map((card) => (
        <GridItem noOfColSpan={1} key={card.id}>
          <ConditionalCard projectId={card.url ? card.id : undefined}>
            <Card className='h-full' backgroundColor='background' size='full' variant='with-image'>
              <CardHeader>
                <CardImage src={card.image} />
                <CardTitle>{card.title}</CardTitle>
                <CardDescription>{card.text}</CardDescription>
              </CardHeader>
              {card.url ? (
                <CardFooter>
                  <Button padding='none' variant='link'>
                    Read more
                  </Button>
                </CardFooter>
              ) : null}
            </Card>
          </ConditionalCard>
        </GridItem>
      ))}
    </Grid>
  );
}
