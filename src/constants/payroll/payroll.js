export const payrollConstant = {
    payroll: {
      user: {
        value: "",
        type: "select",
        db_field: "user_id",
        frontend_field: "user",
        validation: {
          required: true,
          message: "User is required.",
        },
      },
        basicSalary: {
            value: "",
            type: "number",
            db_field: "basic_salary",
            frontend_field: "basic_salary",
            validation: {
            required: true,
            message: "Basic Salary is required.",
            },
        },
        netSalary: {
            value: "",
            type: "number",
            db_field: "net_salary",
            frontend_field: "net_salary",
            validation: {
            required: true,
            message: "Net Salary is required.",
            },
        },
        status: {
            value: "",
            type: "select",
            db_field: "status",
            frontend_field: "status",
            validation: {
            required: true,
            message: "Status is required.",
            },
        },
        paymentDate: {
            value: "",
            type: "date",
            db_field: "payment_date",
            frontend_field: "Payment Date",
            validation: {
            required: true,
            message: "Payment Date is required.",
            },
        },
        payPeriodStart: {
            value: "",
            type: "date",
            db_field: "pay_period_start",
            frontend_field: "Pay Period Start",
            validation: {
            required: true,
            message: "Payment Date is required.",
            },
        },
        payPeriodEnd: {
            value: "",
            type: "date",
            db_field: "pay_period_end",
            frontend_field: "Pay Period End",
            validation: {
            required: true,
            message: "Payment Date is required.",
            },
        },
    },
};