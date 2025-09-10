interface FeatureCardProps {
  title: string;
  content: string;
}

export function FeatureCard({ title, content }: FeatureCardProps) {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-3">{title}</h2>
      <p className="text-gray-600 dark:text-gray-400">{content}</p>
    </div>
  );
}
