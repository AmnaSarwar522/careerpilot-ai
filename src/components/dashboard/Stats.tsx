const stats = [
  {
    title: "Resume Score",
    value: "82%"
  },
  {
    title: "Roadmaps",
    value: "3"
  },
  {
    title: "AI Chats",
    value: "12"
  }
];

export default function Stats() {
  return (
    <div className="grid md:grid-cols-3 gap-6 mb-10">

      {stats.map((item) => (

        <div
          key={item.title}
          className="bg-[#161B2E] rounded-2xl p-6 border border-gray-800"
        >

          <p className="text-gray-400">
            {item.title}
          </p>

          <h2 className="text-4xl font-bold mt-3 text-white">
            {item.value}
          </h2>

        </div>

      ))}

    </div>
  );
}