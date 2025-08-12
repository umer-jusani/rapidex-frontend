export const LabelConstant = {
  shipper: {
    name: {
      value: "",
      type: "text",
      db_field: "name",
      frontend_field: "name",
      validation: {
        required: true,
        message: "Name is required.",
      },
    },
    email: {
      value: "",
      type: "text",
      db_field: "email",
      frontend_field: "email",
      validation: {
        required: true,
        pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        message: "Valid email is required.",
      },
    },
    phone: {
      value: "",
      type: "text",
      db_field: "phone",
      frontend_field: "phone",
      validation: {
        required: true,
        pattern: /^[0-9]{10,15}$/,
        message: "Phone is required.",
      },
    },
    address: {
      value: "",
      type: "text",
      db_field: "address",
      frontend_field: "address",
      validation: {
        required: true,
        message: "Address is required.",
      },
    },
    city: { value: "", type: "text", db_field: "city", frontend_field: "city" },
    country: {
      value: "",
      type: "select",
      options: ["USA", "Canada", "UK", "Australia"],
      db_field: "country",
      frontend_field: "country.id",
    },
    zip: {
      value: "",
      type: "text",
      db_field: "zip_or_postal_code",
      frontend_field: "zip",
    },
    companyName: {
      value: "",
      type: "text",
      db_field: "company_name",
      frontend_field: "company_name",
    },
    
    ntnCnic: {
      value: "",
      type: "text",
      db_field: "ntn_or_cnic",
      frontend_field: "ntn_or_cnic",
    },
  },
  receiver: {
    name: {
      value: "",
      type: "text",
      db_field: "name",
      validation: {
        required: true,
        message: "Name is required.",
      },
      frontend_field: "name",
    },
    email: {
      value: "",
      type: "text",
      db_field: "email",
      frontend_field: "email",
    },
    phone: {
      value: "",
      type: "text",
      db_field: "phone",
      validation: {
        required: true,
        message: "Phone is required.",
      },
      frontend_field: "phone",
    },
    address: {
      value: "",
      type: "text",
      db_field: "address",
      frontend_field: "address",
      validation: {
        required: true,
        message: "Address is required.",
      },
    },
    city: {
      value: "",
      type: "text",
      db_field: "city",
      frontend_field: "city",
      validation: {
        required: true,
        message: "City is required.",
      },
    },
    country: {
      value: "",
      type: "select",
      options: ["USA", "Canada", "UK", "Australia"],
      db_field: "country",
      frontend_field: "country.id",

      validation: {
        required: true,
        message: "Country is required.",
      },
    },
    zip: {
      value: "",
      type: "text",
      db_field: "zip_or_postal_code",
      frontend_field: "zip_or_postal_code",

      validation: {
        required: true,
        message: "Zip is required.",
      },
    },
    companyName: {
      value: "",
      type: "text",
      db_field: "company_name",
      frontend_field: "company_name",

      validation: {
        required: true,
        message: "Company is required.",
      },
    },
  },
  shipmentInfo: {
    packageIdentifier: {
      value: "",
      type: "text",
      db_field: "package_identifier",
      frontend_field: "package_identifier",
      validation: {
        required: true,
        message: "Account No is required.",
      },
      readonly: true,
    },
    accountNo: {
      value: "",
      type: "text",
      db_field: "account_no",
      frontend_field: "account_no",
      validation: {
        required: true,
        message: "Account No is required.",
      },
      readonly: true,
    },
    // reference: {
    //   value: "",
    //   type: "text",
    //   db_field: "shipper_reference",
    //   frontend_field: "shipper_reference",

    //   validation: {
    //     required: true,
    //     message: "Reference is required.",
    //   },
    // },
    airwayBillNo: {
      value: "",
      type: "text",
      db_field: "airbillway",
      frontend_field: "airbillway",
      validation: {
        required: true,
        message: "airway Bill No is required.",
      },
    },
    reference: {
      value: "",
      type: "select",
      options: [],
      db_field: "shipper_reference",
      frontend_field: "shipper_reference.id",
      validation: {
        required: true,
        message: "Reference is required.",
      },
    },
    forwardingNo: {
      value: "",
      type: "text",
      db_field: "forwarding_no",
      frontend_field: "forwarding_no",
    },
    shipmentType: {
      value: {
        id: 2,
        name: "Non-DOX",
        description: "Non-document shipments such as goods or products.",
        created_at: "2024-12-25T02:03:16.000000Z",
        updated_at: "2024-12-25T02:03:16.000000Z",
      },
      type: "select",
      options: [],
      db_field: "shipment_type",
      frontend_field: "shipment_type.id",
      validation: {
        required: true,
        message: "Shipment Type is required.",
      },
    },
    dutiableStatus: {
      value: "",
      type: "select",
      options: [],
      db_field: "dutiable_status",
      frontend_field: "dutiable_status.id",
    },
    packageType: {
      value: "",
      type: "select",
      options: ["Box", "Envelope", "Tube", "Crate"],
      db_field: "package_type",
      frontend_field: "package_type.id",
      validation: {
        required: true,
        message: "Dutiable Status is required.",
      },
    },
    dimension: {
      value: "",
      type: "text",
      db_field: "dimension",
      frontend_field: "dimension",
      validation: {
        required: true,
        message: "Dimension is required.",
      },
    },
    pieces: {
      value: "",
      type: "text",
      db_field: "pieces",
      frontend_field: "pieces",
      validation: {
        required: true,
        message: "Pieces is required.",
      },
    },
    weight: {
      value: "",
      type: "text",
      db_field: "weight",
      frontend_field: "weight",
      validation: {
        required: true,
        message: "Weight is required.",
      },
    },
    currency: {
      value: {
        id: 1,
        name: "Pakistani Rupee",
        symbol: "Rs",
        description: "Official currency of Pakistan.",
        created_at: "2024-12-25T01:25:41.000000Z",
        updated_at: "2024-12-25T01:25:41.000000Z",
      },
      type: "select",
      options: [],
      db_field: "currency",
      frontend_field: "currency.id",

      validation: {
        required: true,
        message: "Currency is required.",
      },
    },
    baggageNumber: {
      value: "",
      type: "text",
      db_field: "baggage_number",
      frontend_field: "baggage_number",
    },
    bookingMode: {
      value: {
        id: 1,
        name: "Cash",
        description: "Payment is made in cash at the time of booking.",
        created_at: "2024-12-25T01:15:06.000000Z",
        updated_at: "2024-12-25T01:15:06.000000Z",
      },
      type: "select",
      options: [],
      db_field: "booking_mode",
      frontend_field: "booking_mode.id",
      validation: {
        required: true,
        message: "Booking Mode is required.",
      },
    },
    fragile: {
      value: "No",
      type: "select",
      options: ["Yes", "No"],
      db_field: "fragile",
      frontend_field: "fragile",
    },
    insurance: {
      value: "No",
      type: "select",
      options: ["Yes", "No"],
      db_field: "insurance",
      frontend_field: "insurance",
    },

    estimatedDelivery: {
      value: "",
      type: "select",
      options: [],
      db_field: "estimated_delivery",
      frontend_field: "invoice_delivery_estimates.id",
      validation: {
        required: true,
        message: "Estimated Delivery is required.",
      },
    },
    service: {
      value: "",
      type: "select",
      options: [],
      db_field: "service",
      frontend_field: "service.id",
      validation: {
        required: true,
        message: "Service is required.",
      },
    },
    carrier: {
      value: "",
      type: "select",
      options: [],
      db_field: "carrier",
      frontend_field: "carrier.id",
    },
    pickupDate: {
      value: "",
      type: "date",
      db_field: "pickup_date",
      frontend_field: "pickup_date",
      validation: {
        required: true,
        message: "PickUp Date is required.",
      },
    },
    DeliveryDate: {
      value: "",
      type: "date",
      db_field: "delivery_date",
      frontend_field: "delivery_date",
    },
  },
};
