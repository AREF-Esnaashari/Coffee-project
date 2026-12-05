import { Suspense } from 'react';
import Logo from './Logo';
import Navbar from './Navbar';
import ThemeToggle from './ThemeToggle';
import Container from './Container';
import Login from './Login';
import AvatarLoading from '@/app/Component/Loadings/AvatarLoading';

async function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-xl">
      <Container className="flex h-20 items-center justify-between gap-4">
        <Logo />
        <Suspense fallback={null}>
          <Navbar />
        </Suspense>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Suspense fallback={<AvatarLoading />}>
            <Login />
          </Suspense>
        </div>
      </Container>
    </header>
  );
}

export default Header;
