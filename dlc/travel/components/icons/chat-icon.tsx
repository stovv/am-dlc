import * as React from 'react';
import Svg, { SvgProps, Path } from 'react-native-svg';

export const ChatIcon = (props: SvgProps) => (
  <Svg width={24} height={24} fill="none" {...props}>
    <Path
      fill={props.color ?? '#898991'}
      fillRule="evenodd"
      d="M22 10.333C22 4.917 17.833 2 12 2S2 4.917 2 10.333c0 5.417 4.167 8.31 9.167 8.31v2.132c0 .423 0 .634.132.84a.986.986 0 0 0 .479.352c.236.066.391.017.704-.08C17 20.333 22 15.75 22 10.333ZM17 10V8H8v2h9Zm-3 4v-2H8v2h6Z"
      clipRule="evenodd"
    />
  </Svg>
);
