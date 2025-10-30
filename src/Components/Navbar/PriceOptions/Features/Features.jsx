import { GiGymBag } from "react-icons/gi";

const Features = ({ features }) => {
  return (
    <div className="space-y-4">
      {features.map((feature, index) => {
        return (
          <div className="text-lg font-medium flex flex-row gap-1 items-baseline content-center justify-center" key={index}>
            <span>
             <GiGymBag></GiGymBag>
            </span>
            {feature}
          </div>
        );
      })}
    </div>
  );
};

export default Features;
