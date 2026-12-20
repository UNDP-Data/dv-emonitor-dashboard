import { Button } from '@undp/design-system-react/Button';
import { Spacer } from '@undp/design-system-react/Spacer';
import { H6, P } from '@undp/design-system-react/Typography';

export default function ResourceCardEl({
  url,
  title,
  text,
}: {
  url: string;
  title?: string;
  text: string;
}) {
  return (
    <a href={url} target='_blank' rel='noopener'>
      <div className='group flex h-full min-h-60 flex-col bg-surface p-6 hover:bg-surface-hover'>
        {title && (
          <>
            <H6 marginBottom='none'>{title}</H6>
            <Spacer size='xl' />
          </>
        )}
        <P size='lg' marginBottom='none' className='line-clamp-3 grow'>
          {text}
        </P>
        <Spacer size='xl' />
        <Button variant='link' padding='none' endIcon='arrow' className='w-fit'>
          Read more
        </Button>
      </div>
    </a>
  );
}
