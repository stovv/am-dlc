import * as React from 'react';
import Svg, { SvgProps, G, Path, Defs, ClipPath } from 'react-native-svg';

export const ProfileIcon = (props: SvgProps) => (
  <Svg width={26} height={26} fill="none" {...props}>
    <G fill={props.color ?? '#898991'} clipPath="url(#a)">
      <Path d="M18.177 8.438c0-3.106-1.294-6.272-5.176-6.272-3.883 0-5.177 3.108-5.177 6.272 0 3.165 2.294 5.645 5.177 5.645 2.882 0 5.176-2.538 5.176-5.645ZM24.917 23.833c0 1.197-.97 2.167-2.166 2.167H3.25a2.167 2.167 0 0 1-2.167-2.167v-.546c.078-1.128.599-2.357 1.396-3.175C4.157 18.391 7.693 16.25 13 16.25c5.816 0 9.236 2.276 10.737 3.984.657.748 1.112 2.068 1.18 3.053v.546Z" />
    </G>
    <Defs>
      <ClipPath id="a">
        <Path fill="#fff" d="M0 0h26v26H0z" />
      </ClipPath>
    </Defs>
  </Svg>
);
