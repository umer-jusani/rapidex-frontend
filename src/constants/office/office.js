export const OfficeConstant = {
    office: {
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
      address: {
        value: "",
        type: "text",
        db_field: "address",
        frontend_field: "address",
        validation: {
          required: true,
          pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
          message: "Valid email is required.",
        },
      },
      phoneNumber: {
        value: "",
        type: "text",
        db_field: "phone_number",
        frontend_field: "phone_number",
        validation: {
          required: true,
          message: "Password is required.",
        },
      },
      city: {
        value: "",
        type: "text",
        db_field: "city",
        frontend_field: "city",
        validation: {
          required: true,
          message: "Password is required.",
        },
      },
      branchType: {
        value: "",
        type: "select",
        db_field: "branch_type_id",
        frontend_field: "roles",
        validation: {
          required: true,
          message: "Confirm password is required.",
        },
      },
    },
  };
  