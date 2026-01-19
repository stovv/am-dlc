import * as React from 'react';
import Svg, { type SvgProps, Path } from 'react-native-svg';

export const HomeIcon = (props: SvgProps) => (
  <Svg width={24} height={24} fill="none" {...props}>
    <Path
      fill={props.color ?? '#898991'}
      d="M1 9.033a3 3 0 0 1 1.243-2.431L10.828.397C11.178.144 11.59 0 12 0c.41 0 .822.144 1.171.397l8.586 6.205A3 3 0 0 1 23 9.033V21a2 2 0 0 1-2 2h-6a1 1 0 0 1-1-1v-5a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v5a1 1 0 0 1-1 1H3a2 2 0 0 1-2-2V9.033Z"
    />
  </Svg>
);
