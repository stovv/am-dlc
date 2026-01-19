import { TurboModuleRegistry, type TurboModule } from 'react-native';

export interface HostNavigationModuleSpec extends TurboModule {
  close(): Promise<boolean>;
}

export const HostNavigationModule = TurboModuleRegistry.getEnforcing<HostNavigationModuleSpec>(
  'HostNavigationModule'
);


