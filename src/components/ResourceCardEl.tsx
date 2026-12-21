import { Button } from '@undp/design-system-react/Button';
import { Spacer } from '@undp/design-system-react/Spacer';
import { H5, H6, P } from '@undp/design-system-react/Typography';

export default function ResourceCardEl({
  url,
  header,
  title,
  text,
}: {
  url: string;
  title: string;
  header?: string;
  text?: string;
}) {
  return (
    <a href={url} target='_blank' rel='noopener'>
      <div className='group flex h-full min-h-60 flex-col bg-surface px-6 py-8 hover:bg-surface-hover'>
        {header && (
          <>
            <H6 marginBottom='none'>{header}</H6>
            <Spacer size='xl' />
          </>
        )}
        <H5 marginBottom='none'>{title}</H5>
        <Spacer size='xl' />
        {text && (
          <P size='lg' marginBottom='none' className='line-clamp-3 grow'>
            {text}
          </P>
        )}
        <Spacer size='xl' />
        <Button variant='link' padding='none' endIcon='arrow-2' className='w-fit'>
          Read more
        </Button>
      </div>
    </a>
  );
}
