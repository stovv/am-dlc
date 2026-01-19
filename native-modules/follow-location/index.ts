import FollowLocationModule from './module';

export class FollowLocationService {
    static async startFollowing(): Promise<boolean> {
        return await FollowLocationModule.startFollowing();
    }

    static async stopFollowing(): Promise<boolean> {
        return await FollowLocationModule.stopFollowing();
    }

    static async isFollowing(): Promise<boolean> {
        return await FollowLocationModule.isFollowing();
    }

    static async zoomIn(): Promise<boolean> {
        return await FollowLocationModule.zoomIn();
    }

    static async zoomOut(): Promise<boolean> {
        return await FollowLocationModule.zoomOut();
    }
}

export default FollowLocationService;


