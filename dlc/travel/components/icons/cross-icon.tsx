import * as React from 'react';
import Svg, { SvgProps, Path } from 'react-native-svg';

export const CrossIcon = (props: SvgProps) => (
  <Svg width={20} height={20} fill="none" {...props}>
    <Path
      fill="#030306"
      fillOpacity={0.88}
      d="M8.822 10 5 13.75 6.25 15 10 11.179 13.75 15 15 13.75 11.179 10 15 6.25 13.75 5 10 8.822 6.25 5 5 6.25 8.822 10Z"
    />
  </Svg>
);
