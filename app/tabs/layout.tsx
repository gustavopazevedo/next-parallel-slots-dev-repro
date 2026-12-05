import { Tabs } from './tabs';

export default function Layout({ children, b }: { children: React.ReactNode; b: React.ReactNode }) {
  return <Tabs a={children} b={b} />;
}
