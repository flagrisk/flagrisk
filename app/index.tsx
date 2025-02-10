import { Stack, Link } from 'expo-router';

import { Container } from '~/components/Container';
import { ScreenContent } from '~/components/ScreenContent';
import { WelcomeSlides } from '~/components/WelcomeSlides/WelcomeSlides';
import { Button } from '~/components/ui/button';

export default function Home() {
  return (
    <>
      <Stack.Screen options={{ title: 'Home' }} />
      <Container>
        <WelcomeSlides />
        <ScreenContent path="app/index.tsx" title="Home" />
        <Link href={{ pathname: '/details', params: { name: 'Dan' } }} asChild>
          <Button> Go to Details </Button>
        </Link>
      </Container>
    </>
  );
}
