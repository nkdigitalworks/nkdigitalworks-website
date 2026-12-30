import Image from "next/image";
/** Original Fitzo mark, presented within the studio's shared website theme. */
export function FitzoIdentity() {
  return <div className="fitzo-identity"><Image src="/apps/fitzo/fitzo-mark.svg" alt="" width={68} height={68} /><strong>Fitzo</strong><span>by NK Digitalworks</span></div>;
}
