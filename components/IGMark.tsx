import { useId } from "react";

export const IG_G_INNER_PATH =
  "M 203.0, 112.0 Q 211, 109 231.0, 110.0 Q 251, 111 254.5, 119.0 Q 258, 127 261.5, 130.5 Q 265, 134 270.5, 136.5 Q 276, 139 249.5, 139.5 Q 223, 140 221.0, 141.0 Q 219, 142 217.0, 145.0 Q 215, 148 215.0, 151.0 Q 215, 154 217.0, 157.0 Q 219, 160 221.0, 161.0 Q 223, 162 253.0, 162.5 Q 283, 163 282.5, 166.0 Q 282, 169 276.0, 170.0 Q 270, 171 264.0, 176.0 Q 258, 181 245.5, 181.0 Q 233, 181 212.5, 195.0 Q 192, 209 191.0, 211.0 Q 190, 213 191.0, 218.0 Q 192, 223 195.0, 225.0 Q 198, 227 201.0, 227.0 Q 204, 227 221.0, 215.5 Q 238, 204 245.0, 203.5 Q 252, 203 252.0, 222.0 Q 252, 241 249.0, 243.0 Q 246, 245 241.0, 246.5 Q 236, 248 220.0, 248.5 Q 204, 249 198.0, 248.0 Q 192, 247 187.5, 244.5 Q 183, 242 181.5, 237.0 Q 180, 232 180.0, 190.0 Q 180, 148 181.0, 142.5 Q 182, 137 185.0, 129.5 Q 188, 122 191.5, 118.5 Q 195, 115 203.0, 112.0 Z";

const IG_OUTER_PATH =
  "M 278.5, 58.5 Q 271, 55 256.0, 52.5 Q 241, 50 220.0, 50.5 Q 199, 51 193.0, 52.5 Q 187, 54 172.5, 61.5 Q 158, 69 148.5, 79.0 Q 139, 89 135.0, 96.5 Q 131, 104 126.5, 120.0 Q 122, 136 122.0, 190.0 Q 122, 244 125.0, 254.0 Q 128, 264 132.0, 271.0 Q 136, 278 141.0, 283.5 Q 146, 289 154.0, 294.0 Q 162, 299 173.5, 302.5 Q 185, 306 198.0, 307.0 Q 211, 308 226.0, 307.5 Q 241, 307 252.0, 304.5 Q 263, 302 269.5, 299.0 Q 276, 296 284.0, 290.5 Q 292, 285 296.0, 280.5 Q 300, 276 304.0, 268.5 Q 308, 261 309.5, 255.5 Q 311, 250 311.0, 221.0 Q 311, 192 308.0, 186.0 Q 305, 180 305.0, 164.0 Q 305, 148 303.0, 145.0 Q 301, 142 294.5, 140.5 Q 288, 139 293.5, 136.5 Q 299, 134 303.5, 129.0 Q 308, 124 309.5, 120.0 Q 311, 116 310.5, 105.5 Q 310, 95 304.0, 83.5 Q 298, 72 292.0, 67.0 Q 286, 62 278.5, 58.5 Z";

const IG_I_PATH =
  "M 47 33 H 97 Q 110 33 110 46 V 279 Q 110 292 97 292 H 47 Q 34 292 34 279 V 46 Q 34 33 47 33 Z";

export const IG_LOGO_PATH = `${IG_I_PATH} ${IG_OUTER_PATH} ${IG_G_INNER_PATH}`;

interface IGMarkProps {
  className?: string;
}

export function IGMark({ className = "" }: IGMarkProps) {
  const gradientId = `ig-mark-${useId().replace(/:/g, "")}`;

  return (
    <svg
      className={`ig-logo ${className}`}
      viewBox="0 0 350 314"
      width={350}
      height={314}
      fill="none"
      aria-hidden="true"
      focusable="false"
      shapeRendering="geometricPrecision"
    >
      <defs>
        <linearGradient id={gradientId} x1="34" y1="50" x2="312" y2="292" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#8E8E93" />
          <stop offset="0.24" stopColor="#F5F5F7" />
          <stop offset="0.48" stopColor="#A7A7AD" />
          <stop offset="0.72" stopColor="#EDEDF2" />
          <stop offset="1" stopColor="#77777E" />
        </linearGradient>
      </defs>
      <path d={IG_LOGO_PATH} fill={`url(#${gradientId})`} fillRule="evenodd" />
    </svg>
  );
}
