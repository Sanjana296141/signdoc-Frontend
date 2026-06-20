function FeatureCard({ title, text }) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-lg hover:scale-105 transition">

      <h3 className="text-xl font-bold mb-3">
        {title}
      </h3>

      <p>
        {text}
      </p>

    </div>
  );
}

export default FeatureCard;