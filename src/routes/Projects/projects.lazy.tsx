import { createLazyRoute, Link } from '@tanstack/react-router';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@undp/design-system-react/Breadcrumb';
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
import { Spacer } from '@undp/design-system-react/Spacer';
import { H1 } from '@undp/design-system-react/Typography';
import { Section } from '@/components/Section';

export function ProjectsListing() {
  const projectCards = [
    {
      title: 'UNDP Defenders Project',
      id: 'defenders',
      text: "Supporting Women's Leadership for a Just, Healthy Planet",
      image: '/imgs/defenders_header_img.webp',
      url: '/projects/defenders',
    },
  ];
  return (
    <Section className='py-16'>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href='/'>Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Project</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <Spacer size='4xl' />
      <H1 size='sm' marginBottom='none'>
        Projects
      </H1>
      <Spacer size='5xl' />
      <Grid noOfCol={{ base: 1, sm: 2 }}>
        {projectCards.map((card) => (
          <GridItem key={card.title}>
            <Link to='/projects/$projectId' params={{ projectId: card.id }}>
              <Card
                className='h-full'
                backgroundColor='background'
                size='full'
                variant='with-image'
              >
                <CardHeader>
                  <CardImage src={card.image} />
                  <CardTitle>{card.title}</CardTitle>
                  <CardDescription>{card.text}</CardDescription>
                </CardHeader>
                <CardFooter>
                  <Button padding='none' variant='link'>
                    <a href={card.url} target='_blank' rel='noopener'>
                      Read more
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            </Link>
          </GridItem>
        ))}
      </Grid>
    </Section>
  );
}

export const Route = createLazyRoute('/projects')({
  component: ProjectsListing,
});
