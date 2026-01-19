import {HostNavigationModule, HostNavigationModuleSpec} from "./module";
export type {HostNavigationModuleSpec} from './module';

export const HostNavigation: HostNavigationModuleSpec = {
  async close(): Promise<boolean> {
    return HostNavigationModule.close();
  },
};


