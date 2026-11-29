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
import { H1, P } from '@undp/design-system-react/Typography';
import { Section } from '@/components/Section';

export function About() {
  return (
    <Section className='py-16'>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href='/'>Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>About</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <Spacer size='4xl' />
      <H1 size='sm' marginBottom='none'>
        About
      </H1>
      <Spacer size='3xl' />
      <P>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla ultricies mauris vitae enim
        mollis, ac vulputate dui pretium. Fusce laoreet sapien magna, vitae dignissim ante
        pellentesque non. Nam enim dui, hendrerit ut sem quis, facilisis euismod massa. Donec sit
        amet mauris eget eros ullamcorper eleifend ac nec augue. Fusce sapien elit, tincidunt sit
        amet leo vitae, maximus interdum felis. Vivamus et tempor erat, eget lacinia ante. Etiam vel
        pulvinar arcu. Mauris porta pretium nibh. Integer sollicitudin sapien ligula, quis blandit
        lectus maximus id. Pellentesque congue euismod lacinia. Nunc tempor massa non justo
        interdum, et blandit magna pharetra. Phasellus pharetra ligula varius justo ultrices
        accumsan. Sed laoreet, neque ullamcorper dignissim bibendum, lorem mi egestas enim, ut
        accumsan enim purus sed tellus. Nunc ornare velit sodales augue aliquam venenatis.
        <br />
        <br />
        Vivamus pellentesque, elit a pulvinar fringilla, lacus leo pellentesque nunc, sed tempor
        ante eros vel justo. Maecenas sodales euismod elit, quis elementum metus faucibus non. Fusce
        blandit maximus odio at dictum. Morbi tempor vel magna vel elementum. Sed sed velit
        scelerisque, pellentesque leo eu, egestas lectus. Vestibulum fermentum dolor vitae egestas
        consequat. Quisque a mauris convallis, lobortis nisl non, interdum odio. Quisque pulvinar
        imperdiet molestie. Pellentesque ac sem pulvinar ex ultrices rutrum ut sodales diam. Vivamus
        vel cursus lorem. Donec et lectus ipsum. Praesent diam velit, dapibus at placerat
        scelerisque, scelerisque ac augue. Nulla suscipit ut lacus condimentum porttitor.
        <br />
        <br />
        Pellentesque quis leo facilisis, pretium ipsum nec, rutrum orci. Fusce lectus diam, porta ac
        urna id, aliquet lacinia erat. Duis vehicula sodales quam, eget vulputate enim pharetra in.
        Nullam lobortis tincidunt mi, eu maximus nisi iaculis sed. Aenean et nunc sagittis, molestie
        enim quis, pellentesque magna. Morbi feugiat, metus at rutrum auctor, nulla ligula blandit
        est, vitae finibus eros diam a turpis.
        <br />
        <br />
        Vivamus pellentesque, elit a pulvinar fringilla, lacus leo pellentesque nunc, sed tempor
        ante eros vel justo. Maecenas sodales euismod elit, quis elementum metus faucibus non. Fusce
        blandit maximus odio at dictum. Morbi tempor vel magna vel elementum. Sed sed velit
        scelerisque, pellentesque leo eu, egestas lectus. Vestibulum fermentum dolor vitae egestas
        consequat. Quisque a mauris convallis, lobortis nisl non, interdum odio. Quisque pulvinar
        imperdiet molestie. Pellentesque ac sem pulvinar ex ultrices rutrum ut sodales diam. Vivamus
        vel cursus lorem. Donec et lectus ipsum. Praesent diam velit, dapibus at placerat
        scelerisque, scelerisque ac augue. Nulla suscipit ut lacus condimentum porttitor.
        <br />
        <br />
        Pellentesque quis leo facilisis, pretium ipsum nec, rutrum orci. Fusce lectus diam, porta ac
        urna id, aliquet lacinia erat. Duis vehicula sodales quam, eget vulputate enim pharetra in.
        Nullam lobortis tincidunt mi, eu maximus nisi iaculis sed. Aenean et nunc sagittis, molestie
        enim quis, pellentesque magna. Morbi feugiat, metus at rutrum auctor, nulla ligula blandit
        est, vitae finibus eros diam a turpis.
      </P>
    </Section>
  );
}

export const Route = createLazyRoute('/about')({
  component: About,
});
