import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"
const Exams = (props: SvgProps) => (
  <Svg
    width={24}
    height={24}
    fill="none"
    {...props}
  >
    <Path
      stroke="#646464"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M13.25 23.25V5.75M18.25 12l2.5 2.5 5-5"
    />
    <Path
      stroke="#646464"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M25.75 4.5V2A1.25 1.25 0 0 0 24.5.75h-6.25a5 5 0 0 0-5 5 5 5 0 0 0-5-5H2A1.25 1.25 0 0 0 .75 2v16.25A1.25 1.25 0 0 0 2 19.5h7.5a3.75 3.75 0 0 1 3.75 3.75A3.75 3.75 0 0 1 17 19.5h7.5a1.25 1.25 0 0 0 1.25-1.25v-1.625"
    />
  </Svg>
)
export default Exams;
