export const shipperTableHeaders = [

  {
    name: "Tracking ID",
    db_field: "tracking_id",
    show: true,
    order: 2,
    section: ["basic", "shipper", "receiver", "payment"],
    filter: {
      key: "trackingId",
      isFilter: true,
      filterNodeName: "input",
    },
  },
  {
    name: "Company Name",
    db_field: "shipper.company_name",
    show: true,
    order: 3,
    section: ["shipper"],
  },
  {
    name: "Name",
    db_field: "shipper.name",
    show: true,
    order: 4,
    section: ["shipper"],
  },
  {
    name: "NTN/CNIC",
    db_field: "shipper.ntn_or_cnic",
    show: true,
    order: 5,
    section: ["shipper"],
  },
  {
    name: "Phone",
    db_field: "shipper.phone",
    show: true,
    order: 6,
    section: ["shipper"]
  },
  {
    name: "Address",
    db_field: "shipper.address",
    show: true,
    order: 7,
    section: ["shipper"],
  },
  {
    name: "City",
    db_field: "shipper.city",
    show: true,
    order: 8,
    section: ["shipper"],
  },
  {
    name: "Country",
    db_field: "shipper.shipper_country.name",
    show: true,
    order: 9,
    section: ["shipper"],
  },
  {
    name: "Email",
    db_field: "shipper.email",
    show: true,
    order: 10,
    section: ["shipper"],
  },
  {
    name: "Zip/Postal Code",
    db_field: "shipper.zip_or_postal_code",
    show: true,
    order: 11,
    section: ["shipper"],
  },
];

