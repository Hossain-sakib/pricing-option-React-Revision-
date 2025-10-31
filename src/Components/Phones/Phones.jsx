import axios from "axios";
import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, Tooltip } from "recharts";

const Phones = () => {
  const [phones, setPhones] = useState([]);
  useEffect(() => {
    // fetch("https://openapi.programming-hero.com/api/phones?search=iphone")
    //   .then((res) => res.json())
    //   .then((content) => setPhones(content.data));
    axios
      .get("https://openapi.programming-hero.com/api/phones?search=iphone")
      .then((items) => {
        const phoneData = items.data.data;
        const phonesWithFakedata = phoneData.map((phone) => {
          const obj = {
            name: phone.phone_name,
            price: parseInt(phone.slug.split("-")[1]),
          };
          return obj;
        });
        setPhones(phonesWithFakedata);
      });
  }, []);
  return (
    <div>
      <h2>{phones.length}</h2>
      <BarChart
        style={{
          width: "100%",
        }}
        responsive
        data={phones}
      >
        <Bar dataKey="price" fill="#8884d8" />
        <XAxis dataKey="name"></XAxis>
        <Tooltip dataKey= "Price"></Tooltip>
      </BarChart>
    </div>
  );
};

export default Phones;
