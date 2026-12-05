import Container from '../Shared/Container';

export default function DashboardLoading() {
  return (
    <Container
      className="flex min-h-[60vh] items-center justify-center py-20"
      aria-busy="true"
      aria-label="Loading dashboard"
    >
      <div className="h-12 w-72 max-w-full animate-pulse rounded bg-secondary" />
    </Container>
  );
}
