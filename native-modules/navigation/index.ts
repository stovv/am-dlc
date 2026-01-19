import { HostNavigationModule } from './module';
export { HostNavigationModule } from './module';

export type { HostNavigationModuleSpec } from './module';


export const HostNavigation = {
  async close(): Promise<boolean> {
    return HostNavigationModule.close();
  },
};


