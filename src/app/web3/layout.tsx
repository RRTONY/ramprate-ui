import PracticeGuideSection from "@/components/practice/PracticeGuideSection";

export default function Web3Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {children}
      <PracticeGuideSection slug="stratum" />
    </>
  );
}
