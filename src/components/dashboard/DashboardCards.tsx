type Props = {
  title: string;
  description: string;
};

export default function DashboardCard({
  title,
  description,
}: Props) {
  return (
    <div className="bg-[#171F35] rounded-2xl p-6 border border-gray-700 hover:border-purple-500 transition">

      <h2 className="text-white text-xl font-bold">

        {title}

      </h2>

      <p className="text-gray-400 mt-2">

        {description}

      </p>

      <button className="mt-5 bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg">

        Open

      </button>

    </div>
  );
}