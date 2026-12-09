export const RAMPRATE_B_CORP_PROFILE =
  "https://www.bcorporation.net/en-us/find-a-b-corp/company/ramp-rate-a-team-inc/";

export function RampRateCertificationLink({
  children = "Certified B Corp",
}: {
  children?: string;
}) {
  return (
    <a
      href={RAMPRATE_B_CORP_PROFILE}
      className="underline decoration-current underline-offset-4"
    >
      {children}
    </a>
  );
}

export function linkRampRateCertification(copy: string) {
  const match = /Certified B Corp/i.exec(copy);
  if (!match) return copy;
  return (
    <>
      {copy.slice(0, match.index)}
      <RampRateCertificationLink>{match[0]}</RampRateCertificationLink>
      {copy.slice(match.index + match[0].length)}
    </>
  );
}
