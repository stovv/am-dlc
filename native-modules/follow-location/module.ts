import { TurboModule, TurboModuleRegistry } from 'react-native';

export interface Spec extends TurboModule {
    startFollowing(): Promise<boolean>;
    stopFollowing(): Promise<boolean>;
    isFollowing(): Promise<boolean>;
    zoomIn(): Promise<boolean>;
    zoomOut(): Promise<boolean>;
}

export default TurboModuleRegistry.getEnforcing<Spec>('FollowLocationModule');


