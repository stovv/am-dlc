import * as React from 'react';
import Svg, { SvgProps, Path } from 'react-native-svg';

export const BookmarkIcon = (props: SvgProps) => (
  <Svg width={24} height={24} fill="none" {...props}>
    <Path
      fill={props.color ?? '#898991'}
      d="M5 5.235V22l6.008-3.837a1.819 1.819 0 0 1 1.984 0L19 22V5.235C19 4.001 18.104 3 17 3H7C5.896 3 5 4.001 5 5.235Z"
    />
  </Svg>
);
