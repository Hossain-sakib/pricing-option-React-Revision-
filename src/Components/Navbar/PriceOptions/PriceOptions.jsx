import PriceOption from "./PriceOption/PriceOption";

const PriceOptions = () => {
  const priceOptions = [
    {
      id: 1,
      name: "Basic Plan",
      price: 29,
      duration: "per month",
      image:
        "https://images.unsplash.com/photo-1558611848-73f7eb4001a1?q=80&w=800&auto=format&fit=crop",
      features: [
        "Access to gym during staffed hours (6 AM - 10 PM)",
        "Locker room and shower access",
        "Free annual fitness assessment",
        "Access to treadmills and bikes",
        "Stretching and mobility area",
        "Free Wi-Fi & water station",
      ],
    },
    {
      id: 2,
      name: "Standard Plan",
      price: 49,
      duration: "per month",
      image:
        "https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=800&auto=format&fit=crop",
      features: [
        "24/7 gym access",
        "Unlimited group classes (Yoga, Zumba)",
        "Free personal training consultation",
        "Access to all branches nationwide",
        "Sauna and steam room access",
        "5 guest passes per month",
      ],
    },
    {
      id: 3,
      name: "Premium Plan",
      price: 69,
      duration: "per month",
      image:
        "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?q=80&w=800&auto=format&fit=crop",
      features: [
        "All Standard Plan benefits",
        "2 personal training sessions/month",
        "Unlimited sauna and recovery lounge",
        "Quarterly body composition check",
        "Nutrition coaching session",
        "Exclusive member discounts (20%)",
      ],
    },
  ];

  return (
    <div>
      <h2 className="5xl">Best Price In the Town</h2>
      <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {priceOptions.map((option) => (
        <PriceOption key={option.id} option={option}></PriceOption>
      ))}
      </div>
    </div>
  );
};

export default PriceOptions;
