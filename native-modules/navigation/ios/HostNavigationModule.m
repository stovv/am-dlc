#import <React/RCTBridgeModule.h>

@interface RCT_EXTERN_MODULE(HostNavigationModule, NSObject)

RCT_EXTERN_METHOD(close:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

@end 