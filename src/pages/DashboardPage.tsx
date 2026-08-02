import Hero from "../components/dashboard/Hero";
import Stats from "../components/dashboard/Stats";
import FeatureCard from "../components/dashboard/FeatureCard";

export default function DashboardPage() {
  return (
    <div>

      <Hero userName="Amna" />

      <Stats />

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

        <FeatureCard
          icon="📄"
          title="Resume Analyzer"
          description="Analyze your ATS score."
        />

        <FeatureCard
          icon="💬"
          title="AI Coach"
          description="Chat with CareerPilot AI."
        />

        <FeatureCard
          icon="🗺️"
          title="Career Roadmap"
          description="Generate learning roadmap."
        />

        <FeatureCard
          icon="🎤"
          title="Interview Prep"
          description="Practice interview questions."
        />

        <FeatureCard
          icon="👤"
          title="Profile"
          description="Manage your account."
        />

        <FeatureCard
          icon="⚙️"
          title="Settings"
          description="Customize your experience."
        />

      </div>

    </div>
  );
}