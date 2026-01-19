export interface HostNavigationModuleSpec {
  close(): Promise<boolean>;
}

export const HostNavigationModule: HostNavigationModuleSpec = {
  async close(): Promise<boolean> {
    return true;
  },
};


