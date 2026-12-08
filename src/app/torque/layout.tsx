import TorqueSubNav from "@/components/torque/TorqueSubNav";
import OnlyAtPath from "@/components/practice/OnlyAtPath";
import PracticeGuideSection from "@/components/practice/PracticeGuideSection";

export default function TorqueLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <TorqueSubNav />
      {children}
      <OnlyAtPath path="/torque">
        <PracticeGuideSection slug="torque" />
      </OnlyAtPath>
    </>
  );
}
