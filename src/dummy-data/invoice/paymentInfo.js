export const paymentInfoHeadings = [
  {
    name: "Currency",
    db_field: "payment_info.invoice_currency.name",
    show: true,
    order: 3,
    section: ["paymentinfo"],
  },
  {
    name: "Total Frieght",
    db_field: "shipper_info.account_no",
    show: true,
    order: 122,
    section: ["paymentinfo"],
  },
  {
    name: "PickUp charges",
    db_field: "payment_info.pickup_charges",
    show: true,
    order: 3,
    section: ["paymentinfo"],
  },
  {
    name: "Recieved Amount",
    db_field: "payment_info.received_amount",
    show: true,
    order: 3,
    section: ["paymentinfo"],
  },
  {
    name: "Total Amount",
    db_field: "payment_info.total_freight + payment_info.pickup_charges",
    show: true,
    order: 3,
    section: ["paymentinfo"],
  },
  {
    name: "Balance Amount",
    db_field:
      "payment_info.total_freight + payment_info.pickup_charges - payment_info.received_amount",
    show: true,
    order: 3,
    section: ["paymentinfo"],
  },
];
