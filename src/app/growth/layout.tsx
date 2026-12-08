import PracticeGuideSection from "@/components/practice/PracticeGuideSection";

export default function GrowthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {children}
      <PracticeGuideSection slug="syzygy" />
    </>
  );
}
