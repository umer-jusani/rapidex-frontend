export const UserConstant = {
    user: {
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
      password: {
        value: "",
        type: "password",
        db_field: "password",
        frontend_field: "password",
        validation: {
          required: true,
          message: "Password is required.",
        },
      },
      confirm_password: {
        value: "",
        type: "password",
        db_field: "password_confirmation",
        frontend_field: "password_confirmation",
        validation: {
          required: true,
          message: "Confirm password is required.",
        },
      },
      roles: {
        value: "",
        type: "select",
        db_field: "roles",
        frontend_field: "roles",
        validation: {
          required: true,
          message: "Confirm password is required.",
        },
      },
      branch: {
        value: "",
        type: "select",
        db_field: "branch_id",
        frontend_field: "branch",
        validation: {
          required: true,
          message: "Confirm password is required.",
        },
      },
      systemAccess: {
        value: "",
        type: "select",
        db_field: "system_access",
        frontend_field: "system_access",
        options :["Yes", "No"],
        validation: {
          required: true,
          message: "Confirm password is required.",
        },
      },
    },
  };
  