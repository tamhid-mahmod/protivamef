import { MainLayout } from 'src/layouts/main';

import { ReNew } from 'src/sections/renew';

// ----------------------------------------------------------------------

type Props = {
  children: React.ReactNode;
};

export default function Layout({ children }: Props) {
  return <MainLayout>{children}</MainLayout>;
}
