"use client";

import React, { useEffect, useState } from "react";
import { Accordion, Table, Dropdown, Form, Button } from "react-bootstrap";
import axios from "axios";
import "./style.css";
import InputField from "@/components/generic/form/InputField";
import { baseURL } from "../../../../config";
import { useSearchParams } from "next/navigation";

export default function RolesPermissionAccordion() {
  const [roles, setRoles] = useState([]);
  const [permissionsState, setPermissionsState] = useState([]);
  const [groupedPermissions, setGroupedPermissions] = useState({});
  const [newRole, setNewRole] = useState("");
  const [newPermission, setNewPermission] = useState("");
  const searchParams = useSearchParams();
  const id = searchParams.get("id");


  if (!id) {
    return (
      <div className="container mt-5 d-flex flex-column align-items-center  justify-content-center">
        <h3 className="text-center">Please select a branch to manage roles and permissions.</h3>
      </div>
    );
  }
  useEffect(() => {
    fetchRolesAndPermissions();
  }, []);

  const fetchRolesAndPermissions = async () => {
    if (!id) {
      return;
    }
    const rolesRes = await axios.get(`${baseURL}/api/branches/${id}/roles`);
    setRoles(rolesRes.data.data);
    setPermissionsState(
      rolesRes?.data.data?.map((role) =>
        role.permissions?.map((permission) => permission.name)
      ) || []
    );

    const permissionsRes = await axios.get(`${baseURL}/api/permissions`);
    const permissions = permissionsRes.data.data;

    const grouped = permissions.reduce((acc, perm) => {
      const category = inferCategoryFromName(perm.name);
      if (!acc[category]) acc[category] = [];
      acc[category].push(perm);
      return acc;
    }, {});

    setGroupedPermissions(grouped);
  };

  const inferCategoryFromName = (name) => {
    if (name.includes("Tracking")) return "Tracking";
    if (name.includes("Bin Invoice")) return "Bin Invoice";
    if (name.includes("Invoice")) return "Invoice";
    if (name.includes("User")) return "User Management";
    if (name.includes("Label")) return "Label";
    return "Uncategorized";
  };

  const handlePermissionChange = (roleIndex, permission) => {
    const updatedPermissions = [...permissionsState];
    const permissionIndex = updatedPermissions[roleIndex]?.indexOf(permission);

    if (permissionIndex === -1 || permissionIndex === undefined) {
      updatedPermissions[roleIndex]?.push(permission);
    } else {
      updatedPermissions[roleIndex]?.splice(permissionIndex, 1);
    }

    setPermissionsState(updatedPermissions);

    axios.post(`${baseURL}/api/assign-permissions`, {
      role: roles[roleIndex]?.name,
      permissions: updatedPermissions[roleIndex] || [],
    });
  };

  const handleDeleteRole = async (roleId) => {
    if (!window.confirm("Are you sure you want to delete this role?")) return;
    if (!id) {
      return;
    }
    try {
      await axios.delete(`${baseURL}/api/branches/${id}/roles/${roleId}`);
      setRoles(roles.filter((role) => role.id !== roleId)); // Update roles list in state
      alert("Role deleted successfully.");
    } catch (error) {
      console.error("Failed to delete role:", error.response?.data || error);
      alert("Failed to delete role. Please try again.");
    }
  };

  const handleAddRole = async () => {
    if (!newRole.trim()) return alert("Role name cannot be empty!");
    if (!id) {
      return;
    }
    try {
      const res = await axios.post(`${baseURL}/api/branches/${id}/roles`, {
        name: newRole,
      });
      setRoles([...roles, res.data.data]); // Update roles list with new role
      setNewRole(""); // Reset input field
    } catch (error) {
      console.error("Failed to add role:", error.response?.data || error);
      alert("Failed to add role. Please try again.");
    }
  };

  const handleAddPermission = async () => {
    if (!newPermission.trim()) return alert("Permission name cannot be empty!");

    try {
      const res = await axios.post(`${baseURL}/api/permissions`, {
        name: newPermission,
      });

      // Add the new permission to the grouped permissions
      const newPerm = res.data.permission;
      const category = inferCategoryFromName(newPerm.name);
      setGroupedPermissions((prev) => ({
        ...prev,
        [category]: [...(prev[category] || []), newPerm],
      }));

      setNewPermission(""); // Reset input field
    } catch (error) {
      console.error("Failed to add permission:", error.response?.data || error);
      alert("Failed to add permission. Please try again.");
    }
  };

  return (
    <div className="container-fluid mt-5">
      {/* Add Role Section */}
      {/* Add Role Section */}
      <div className="row">
        <div className="col-md-6">
          <Form
            className="d-flex align-items-center mb-3"
            style={{ maxWidth: "100%" }}
          >
            <InputField
              label=""
              placeholder="Enter New Role Name"
              type="text"
              value={newRole}
              setValue={(value) => setNewRole(value)}
              style={{ flex: 1 }}
            />
            <Button
              onClick={handleAddRole}
              className="mt-3 ms-3"
              style={{
                color: "white",
                backgroundColor: "#ff5733",
                whiteSpace: "nowrap",
                height: "38px",
              }}
            >
              Add Role
            </Button>
          </Form>
        </div>
        <div className="col-md-6">
          {/* Add Permission Section */}
          <Form
            className="d-flex align-items-center"
            style={{ maxWidth: "100%" }}
          >
            <InputField
              label=""
              placeholder="Enter New Permission Name"
              type="text"
              value={newPermission}
              setValue={(value) => setNewPermission(value)}
              style={{ flex: 1 }}
            />
            <Button
              onClick={handleAddPermission}
              className="mt-3 ms-3"
              style={{
                color: "white",
                backgroundColor: "#ff5733",
                whiteSpace: "nowrap",
                height: "38px",
              }}
            >
              Add Permission
            </Button>
          </Form>
        </div>
      </div>
      {/* Permissions Accordion */}
      <div className="accordion" id="permissionsAccordion">
        {Object.keys(groupedPermissions).map((category, index) => (
          <Accordion key={index} defaultActiveKey={index.toString()}>
            <Accordion.Item eventKey={index.toString()}>
              <Accordion.Header>{category}</Accordion.Header>
              <Accordion.Body>
                <div className="table-responsive">
                  <Table bordered hover>
                    <thead>
                      <tr>
                        <th>Permission Name</th>
                        {roles.length > 0 &&
                          roles.map((role, roleIndex) => (
                            <th key={roleIndex}>
                              <div className="d-flex align-items-center">
                                {role?.name}
                                <Dropdown>
                                  <Dropdown.Toggle
                                    variant="light"
                                    size="sm"
                                    style={{
                                      background: "transparent",
                                      border: "none",
                                    }}
                                  >
                                    ⚙️
                                  </Dropdown.Toggle>
                                  <Dropdown.Menu>
                                    <Dropdown.Item
                                      onClick={() => handleDeleteRole(role.id)}
                                    >
                                      Delete Role
                                    </Dropdown.Item>
                                  </Dropdown.Menu>
                                </Dropdown>
                              </div>
                            </th>
                          ))}
                      </tr>
                    </thead>
                    <tbody>
                      {groupedPermissions[category].map(
                        (permission, permissionIndex) => (
                          <tr key={permission.id}>
                            <td>{permission.name}</td>
                            {roles.map((_, roleIndex) => (
                              <td key={roleIndex}>
                                <input
                                  className="checkbox-input"
                                  type="checkbox"
                                  checked={permissionsState[
                                    roleIndex
                                  ]?.includes(permission.name)}
                                  onChange={() =>
                                    handlePermissionChange(
                                      roleIndex,
                                      permission.name
                                    )
                                  }
                                />
                              </td>
                            ))}
                          </tr>
                        )
                      )}
                    </tbody>
                  </Table>
                </div>
              </Accordion.Body>
            </Accordion.Item>
          </Accordion>
        ))}
      </div>
    </div>
  );
}
