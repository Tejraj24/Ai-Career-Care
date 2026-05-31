import Card from "../ui/Card";

export default function DashboardMain() {
  const cards = [
    {
      title: "Resume Upload",
      description: "Upload your resume for AI analysis and ATS improvement.",
    },

    {
      title: "AI Insights",
      description: "Get personalized career recommendations and skill analysis.",
    },

    {
      title: "Interview Practice",
      description: "Practice technical and HR interview questions with AI feedback.",
    },
  ];
  return (
    <div className="flex-1 p-6">

      <div className="space-y-6">

        {/* Dashboard Heading */}
        <div>
          <h1 className="text-3xl font-bold">
            AI Career Copilot
          </h1>

          <p className="text-gray-400 mt-2">
            Track your AI career preparation and interview progress.
          </p>

        </div>

        <div className = "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          

        {cards.map((card, index) => (
          <Card
            key={index}
            title={card.title}
            description={card.description}
          />
        ))}

        </div>

      </div>

    </div>
  );
}