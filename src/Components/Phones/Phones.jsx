import axios from "axios";
import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  YAxis,
} from "recharts";
import { Oval } from "react-loader-spinner";

const Phones = () => {
  const [loading, setLoading] = useState(true);
  const [phones, setPhones] = useState([]);

  useEffect(() => {
    axios
      .get("https://openapi.programming-hero.com/api/phones?search=iphone")
      .then((items) => {
        const phoneData = items.data.data;
        const phonesWithFakedata = phoneData.map((phone) => ({
          name: phone.phone_name,
          price: parseInt(phone.slug.split("-")[1]) || 0, // fallback if not numeric
        }));
        setPhones(phonesWithFakedata);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching phones:", error);
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ width: "100%", textAlign: "center" }}>
      {loading ? (
        <div style={{ display: "flex", justifyContent: "center", marginTop: "50px" }}>
          <Oval
            height={80}
            width={80}
            color="#4fa94d"
            visible={true}
            ariaLabel="oval-loading"
            secondaryColor="#4fa94d"
            strokeWidth={2}
            strokeWidthSecondary={2}
          />
        </div>
      ) : (
        <>
          <h2>Total Phones: {phones.length}</h2>

          {/* Chart must have a fixed height */}
          <div style={{ width: "100%", height: 400 }}>
            <ResponsiveContainer>
              <BarChart data={phones} margin={{ top: 20, right: 30, left: 20, bottom: 80 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="name"
                  angle={-45}
                  textAnchor="end"
                  interval={0}
                  height={100}
                />
                <YAxis />
                <Tooltip />
                <Bar dataKey="price" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
    </div>
  );
};

export default Phones;
