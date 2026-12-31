import "react";

/** Variabel CSS boleh ditulis langsung di `style`. */
declare module "react" {
  interface CSSProperties {
    [variable: `--${string}`]: string | number | undefined;
  }
}
