import { Link } from '@tanstack/react-router';

export function ConditionalCard({
  projectId,
  children,
}: {
  projectId?: string;
  children: React.ReactNode;
}) {
  if (!projectId) return <>{children}</>;
  return (
    <Link to='/projects/$projectId' params={{ projectId }}>
      {children}
    </Link>
  );
}
