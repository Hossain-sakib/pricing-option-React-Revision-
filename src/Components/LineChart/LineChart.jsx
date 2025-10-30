import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const GymBarChart = () => {
  const gymMembers = [
    { id: 1, name: "Aisha Rahman", score: 85, attendance: 5, bmi: 21.3 },
    { id: 2, name: "Rafi Ahmed", score: 78, attendance: 4, bmi: 23.5 },
    { id: 3, name: "Nusrat Jahan", score: 92, attendance: 6, bmi: 22.9 },
    { id: 4, name: "Tariq Hasan", score: 74, attendance: 3, bmi: 25.9 },
    { id: 5, name: "Mitu Chowdhury", score: 88, attendance: 5, bmi: 21.3 },
    { id: 6, name: "Sakib Hossain", score: 95, attendance: 6, bmi: 23.1 },
    { id: 7, name: "Farhana Akter", score: 81, attendance: 5, bmi: 21.6 },
    { id: 8, name: "Rony Karim", score: 69, attendance: 3, bmi: 25.7 },
    { id: 9, name: "Mim Khan", score: 90, attendance: 6, bmi: 21.1 },
    { id: 10, name: "Jahidul Islam", score: 76, attendance: 4, bmi: 25.2 },
  ];

  return (
    <div className="w-full flex justify-center mt-10">
      <ResponsiveContainer width="90%" height={500}>
        <BarChart data={gymMembers}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" tick={{ fontSize: 12 }} interval={0} />
          <YAxis domain={[0, "auto"]} />
          <Tooltip />
          <Legend />

          <Bar dataKey="score" fill="cyan" name="Performance Score" />
          <Bar dataKey="attendance" fill="orange" name="Weekly Attendance" />
          <Bar dataKey="bmi" fill="blue" name="BMI" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default GymBarChart;
