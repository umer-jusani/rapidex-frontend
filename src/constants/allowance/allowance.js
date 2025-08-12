export const allowanceConstant = {
  allowance: {
    payroll: {
      value: "",
      type: "select",
      db_field: "payroll_id",
      frontend_field: "payroll",
      validation: {
        required: false,
        message: "",
      },
      options: [],
    },
    type: {
      value: "",
      type: "select",
      db_field: "allowance_type_id",
      frontend_field: "type",
      validation: {
        required: true,
        message: "Type is required.",
      },
      options: [],
    },
    amount: {
      value: "",
      type: "number",
      db_field: "amount",
      frontend_field: "amount",
      validation: {
        required: true,
        message: "Amount is required.",
      },
    },
    description: {
      value: "",
      type: "text",
      db_field: "description",
      frontend_field: "description",
      validation: {
        required: false,
        message: "",
      },
    },
  },
};