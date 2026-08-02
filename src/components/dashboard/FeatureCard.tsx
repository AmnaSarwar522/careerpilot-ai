import Card from "../ui/Card";

type Props = {
  title: string;
  description: string;
  icon: string;
};

export default function FeatureCard({
  title,
  description,
  icon,
}: Props) {
  return (
    <Card>

      <div className="text-5xl">
        {icon}
      </div>

      <h2 className="text-2xl font-bold text-white mt-6">
        {title}
      </h2>

      <p className="text-gray-400 mt-3 leading-7">
        {description}
      </p>

    </Card>
  );
}