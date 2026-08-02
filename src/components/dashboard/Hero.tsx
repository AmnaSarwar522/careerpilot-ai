import Button from "../ui/Button";

type Props = {
  userName: string;
};

export default function Hero({ userName }: Props) {
  return (
    <section className="mb-10">

      <div className="flex items-center justify-between flex-wrap gap-6">

        <div>

          <h1 className="text-5xl font-bold text-white leading-tight">
            Welcome back,
            <span className="text-violet-400"> {userName}</span> 👋
          </h1>

          <p className="text-gray-400 mt-4 text-lg">
            Build your dream career with AI-powered guidance.
          </p>

          <div className="flex gap-4 mt-8">

            <Button>
              Analyze Resume
            </Button>

            <Button>
              AI Coach
            </Button>

          </div>

        </div>

      </div>

    </section>
  );
}