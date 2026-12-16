export const statusLabels = { OutOfDelivery: "Out for delivery" };

export const money = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(Number(value) || 0);

export const date = (value) =>
  value
    ? new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }).format(new Date(value))
    : "Date unavailable";

export const statusClass = (status) => {
  if (status === "Delivered") return "bg-[#eaf5ed] text-[#28764b] ring-[#d9eadc]";
  if (status === "Shipped" || status === "OutOfDelivery") return "bg-[#eaf1f4] text-[#426b80] ring-[#d9e7ec]";
  return "bg-[#faf2e5] text-[#946a34] ring-[#efe3ce]";
};
