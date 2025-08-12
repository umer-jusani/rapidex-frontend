export const salaryStatusConstant = {
  salaryStatus: {
    name: {
      value: "",
      type: "text",
      db_field: "name",
      frontend_field: "name",
      validation: {
        required: true,
        message: "Status Name is required.",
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