import PracticeGuideSection from "@/components/practice/PracticeGuideSection";

export default function ImpactSoulLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {children}
      <PracticeGuideSection slug="impactsoul" />
    </>
  );
}
