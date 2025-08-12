export const menuItems = [
    { name: "Dashboard", icon: "bi-house", link: "/dashboard", permissions: [] },
    {
      name: "Tracking",
      icon: "bi-truck",
      link: "/tracking",
      permissions: ["Read Tracking"],
    },
    {
      name: "Manifest",
      icon: "bi-truck",
      link: "/manifest",
      permissions: ["Create Invoice", "Read Invoice", "Update Invoice", "Delete Invoice"],
    },
    {
      name: "Label Creation",
      icon: "bi-tags",
      link: "/label",
      permissions: ["Read Label"],
    },
    {
      name: "Invoice",
      icon: "bi-file-earmark-text",
      link: "/invoice",
      permissions: ["Read Invoice"],
    },
  
    {
      name: "Ledger",
      icon: "bi-journal-text",
      link: "/ledger",
      permissions: ["Read Invoice"],
    },
    // {
    //   name: "Permission Requests",
    //   icon: "bi-shield-check",
    //   link: "/roles-permissions",
    //   permissions: ["Roles Permission"],
    // },
    {
      name: "Office",
      icon: "bi-shield-check",
      link: "/office",
      permissions: ["Roles Permission"],
    },
    {
      name: "Users",
      icon: "bi-shield-check",
      link: "/users",
      permissions: ["Roles Permission"],
    },
     {
      name: "Payroll",
      icon: "bi-currency-exchange",
      link: "/payroll",
      permissions: ["Read Invoice"],
    },
    { name: "Log Out", icon: "bi-box-arrow-right", link: "/logout" },
  ];
  