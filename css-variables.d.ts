import "react";

declare module "react" {
  // allow style={{ "--i": 0 }}
  interface CSSProperties {
    [variable: `--${string}`]: string | number | undefined;
  }
}
