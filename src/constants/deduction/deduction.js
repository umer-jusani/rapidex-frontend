export const deductionConstant = {
  deduction: {
    user: {
      value: "",
      type: "select",
      db_field: "user_id",
      frontend_field: "user",
      validation: {
        required: true,
        message: "User is required.",
      },
      options: [],
    },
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
    deductionType: {
      value: "",
      type: "select",
      db_field: "deduction_type_id",
      frontend_field: "deduction_type",
      validation: {
        required: true,
        message: "Deduction Type is required.",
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