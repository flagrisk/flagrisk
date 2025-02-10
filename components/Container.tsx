import { SafeAreaView } from 'react-native';

import { cn } from '~/lib/utils';

export const Container = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <SafeAreaView
      style={{
        backgroundColor: '#0E0E10',
      }}
      className={cn(styles.container, className)}>
      {children}
    </SafeAreaView>
  );
};

const styles = {
  container: 'flex flex-1 h-full w-max',
};
