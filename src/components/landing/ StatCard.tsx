import { Monitor } from "lucide-react";

const StatCard = ({
  icon: Icon = Monitor,
  count,
  label,
  bg = "bg-blue-100",
  iconColor = "text-blue-400",
}) => {
  return (
    <div
      className={`w-full max-w-[280px] rounded-2xl p-6 flex items-center gap-5 ${bg} shadow-md hover:shadow-xl transform hover:scale-[1.02] transition-all duration-300 ease-in-out`}
    >
      <div
        className={`p-3 rounded-full bg-white shadow-sm ${iconColor} flex items-center justify-center`}
      >
        <Icon className={`w-8 h-8`} />
      </div>
      <div>
        <h4 className="text-2xl font-semibold text-gray-800">{count}</h4>
        <p className="text-sm text-gray-600">{label}</p>
      </div>
    </div>
  );
};

export default StatCard;
