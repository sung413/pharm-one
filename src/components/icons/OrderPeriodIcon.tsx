import SvgIcon, { type SvgIconProps } from "@mui/material/SvgIcon";

type OrderPeriodIconProps = Omit<SvgIconProps, "children"> & {
  period: "morning" | "afternoon";
};

const PeriodLabel = ({ children, fill }: { children: string; fill: string }) => (
  <text
    x="39"
    y="37.5"
    textAnchor="end"
    fontSize="11"
    fontWeight="700"
    fill={fill}
    stroke="#FFF8FB"
    strokeWidth="3"
    paintOrder="stroke"
    fontFamily="Pretendard Variable, Pretendard, sans-serif"
  >
    {children}
  </text>
);

const MorningOrderIcon = () => (
  <>
    <g stroke="#F0B429" strokeWidth="2.4" strokeLinecap="round">
      <line x1="15" y1="2.2" x2="15" y2="6.6" />
      <line x1="15" y1="21.4" x2="15" y2="25.8" />
      <line x1="1.6" y1="14" x2="6" y2="14" />
      <line x1="24" y1="14" x2="28.4" y2="14" />
      <line x1="5.5" y1="4.5" x2="8.6" y2="7.6" />
      <line x1="21.4" y1="20.4" x2="23.2" y2="22.2" />
      <line x1="5.5" y1="23.5" x2="8.6" y2="20.4" />
      <line x1="21.4" y1="7.6" x2="24.5" y2="4.5" />
    </g>
    <circle cx="15" cy="14" r="5.8" fill="#F0B429" />
    <PeriodLabel fill="#C48A12">AM</PeriodLabel>
  </>
);

const AfternoonOrderIcon = () => (
  <>
    <mask id="afternoon-moon" maskUnits="userSpaceOnUse" x="0" y="0" width="40" height="40">
      <circle cx="14" cy="15" r="8.6" fill="#fff" />
      <circle cx="19.2" cy="12.4" r="7.4" fill="#000" />
    </mask>
    <circle cx="14" cy="15" r="8.6" fill="#5E7194" mask="url(#afternoon-moon)" />
    <PeriodLabel fill="#5E7194">PM</PeriodLabel>
  </>
);

export const OrderPeriodIcon = ({ period, sx, ...props }: OrderPeriodIconProps) => (
  <SvgIcon
    viewBox="0 0 40 40"
    aria-hidden
    {...props}
    sx={[{ fontSize: 40, flexShrink: 0 }, ...(Array.isArray(sx) ? sx : [sx])]}
  >
    {period === "morning" ? <MorningOrderIcon /> : <AfternoonOrderIcon />}
  </SvgIcon>
);
