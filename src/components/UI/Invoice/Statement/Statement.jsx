"use client";

import React, { useEffect, useState } from "react";
import { X, Pencil, Save } from "lucide-react";
import {
  getStatementsApi,
  storeStatementApi,
} from "@/app/api/invoice/statement/statementApi";

const themes = {
  darkPurple: {
    background: "#2C1241",
    headerBorder: "#3C1A57",
    inputBg: "#F56A00",
    inputBorder: "#2C1241",
    text: "#FFFFFF",
    label: "#D9C8E9",
    accent: "#F56A00",
    success: "#00C58E",
    error: "#F05D5E",
  },
};

const formatPKR = (v) =>
  new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    minimumFractionDigits: 0,
  }).format(v);

const StatementOffCanvas = ({ isOpen, onClose, ledger, themeName, invoiceId }) => {
  const theme = themes[themeName] || themes.darkPurple;
  const [rows, setRows] = useState([]);
  const [edit, setEdit] = useState([]);
  const [errs, setErrs] = useState([]);
  const [loading, setLoading] = useState(false);

  const opening = ledger?.total_amount - ledger?.received_amount;

  useEffect(() => {
    if (isOpen && invoiceId) fetchRows();
  }, [isOpen, invoiceId]);

  const fetchRows = async () => {
    try {
      setLoading(true);
      const res = await getStatementsApi(invoiceId);
      const mapped = (res?.data || []).map((r) => ({
        ...r,
        date: new Date(r.date).toISOString().split("T")[0],
        debit: r.transaction_type === 1 ? +r.value : 0,
        credit: r.transaction_type === 2 ? +r.value : 0,
        desc: r.narration || "",
      }));

      const openingRow = {
        id: "__opening__",
        date: "",
        desc: "Opening Balance",
        debit: 0,
        credit: 0,
        balance: opening,
        created_by_user: { name: "-" },
        created_at: new Date(),
      };

      const allRows = [openingRow, ...mapped];
      setRows(allRows);
      setEdit(allRows.map(() => false));
      setErrs(allRows.map(() => ({ })));
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const h = (e) => {
      if (isOpen && e.ctrlKey && e.key.toLowerCase() === "n") {
        if (["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) return;
        e.preventDefault();
        addRow();
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [isOpen, rows]);

 const addRow = () => {
  const currentDate = new Date().toISOString().split("T")[0]; // "YYYY-MM-DD"
  
  setRows([
    ...rows,
    { date: currentDate, desc: "TO RECORD SHIPMENT INVOICE", debit: 0, credit: 0 }
  ]);
  setEdit([...edit, true]);
  setErrs([...errs, {}]);
};

  const validate = (r) => {
    const e = {};
    if (!r.date) e.date = true;
    if ((r.debit && r.credit) || (!r.debit && !r.credit)) e.dc = true;
    return e;
  };

  const saveRow = async (i) => {
    const row = rows[i];
    if (row.id === "__opening__") return;

    const error = validate(row);
    if (Object.keys(error).length) {
      const copy = [...errs];
      copy[i] = error;
      setErrs(copy);
      return;
    }
    const payload = {
      value: row.debit || row.credit,
      date: row.date,
      narration: row.desc,
      debit: !!row.debit,
      credit: !!row.credit,
      transaction_type: row.debit ? 1 : 2,
    };
    try {
      await storeStatementApi(payload, invoiceId);
      fetchRows();
    } catch (e) {
      console.error(e);
    }
  };

  const removeRow = async (i) => {
    const r = rows[i];
    if (r.id) return;
    const newRows = rows.filter((_, idx) => idx !== i);
    setRows(newRows);
    setEdit(edit.filter((_, idx) => idx !== i));
    setErrs(errs.filter((_, idx) => idx !== i));
  };

  const calcRunning = (idx) => {
    if (rows[idx]?.id === "__opening__") return `${formatPKR(opening)} Dr`;

    let bal = opening;
    for (let i = 1; i <= idx; i++) {
      bal += rows[i].credit;
      bal -= rows[i].debit;
    }
    return `${formatPKR(Math.abs(bal))} ${bal < 0 ? "Cr" : "Dr"}`;
  };

  const totalDebit = rows.reduce((a, r) => a + (r.debit || 0), 0);
  const totalCredit = rows.reduce((a, r) => a + (r.credit || 0), 0);
  const closingBalVal = opening + totalCredit - totalDebit;
  const closingBalStr = `${formatPKR(Math.abs(closingBalVal))} ${closingBalVal < 0 ? "Cr" : "Dr"}`;
  
  return (
    <div
      className={`offcanvas offcanvas-end ${isOpen ? "show" : ""}`}
      style={{
        visibility: isOpen ? "visible" : "hidden",
        width: "100%",
        background: theme.background,
        color: theme.text,
        fontSize: 13,
        fontFamily: "Inter, sans-serif",
        boxShadow: "-10px 0 25px rgba(0,0,0,0.6)",
        zIndex: 1050,
      }}
    >
      <div
        className="offcanvas-header px-4 py-3"
        style={{ borderBottom: `1px solid ${theme.headerBorder}` }}
      >
        <span>🧾 Ledger Statement</span>
        <button
          onClick={onClose}
          className="btn p-0"
          style={{ background: "transparent", color: theme.label }}
        >
          <X size={18} />
        </button>
      </div>
      <div
        className="ml-2 pt-3 pb-3 pl-3 d-flex justify-content-between"
        style={{ backgroundColor: theme.accent, padding: "20px" }}
      >
        <div>
          <div style={{ fontSize: 11, color: theme.label }}>Company</div>
          <div style={{ fontSize: 16, fontWeight: 600 }}>{ledger.company}</div>
        </div>
        <div>
          <div style={{ fontSize: 11, color: theme.label }}>Ledger Number</div>
          <div style={{ fontSize: 16, fontWeight: 600 }}>
            ({ledger.ledger_id})
          </div>
        </div>
        <div>
          <div style={{ fontSize: 11, color: theme.label }}>
            Range ({ledger.type})
          </div>
          <div style={{ fontSize: 16, fontWeight: 600 }}>{ledger.value}</div>
        </div>
        <div>
          <div style={{ fontSize: 11, color: theme.label }}>Shipments</div>
          <div style={{ fontSize: 16, fontWeight: 600 }}>
            {ledger.total_shipments}
          </div>
        </div>
        <div>
          <div style={{ fontSize: 11, color: theme.label }}>
            OPENING BALANCE (Dr)
          </div>
          <div style={{ fontSize: 16, fontWeight: 600 }}>
            {formatPKR(opening)}
          </div>
        </div>
        <div>
          <div style={{ fontSize: 11, color: theme.label }}>
            CURRENT BALANCE
          </div>
          <div style={{ fontSize: 16, fontWeight: 600 }}>{closingBalStr}</div>
        </div>
      </div>
      <div
        className="offcanvas-body"
        style={{ paddingBottom: 120, backgroundColor: "white" }}
      >
        <div className="d-flex justify-content-between align-items-center mb-2">
          <strong>Entries</strong>
          <button
            className="btn btn-sm"
            style={{ background: theme.accent, color: "#fff" }}
            onClick={addRow}
          >
            + Add
          </button>
        </div>

        <div
          className="row g-2 mb-2 mt-3 px-2 pt-3"
          style={{ fontWeight: "bold", backgroundColor: "rgb(245 106 0)" }}
        >
          <div className="col" style={{ color: "black" }}>
            Sr#
          </div>  
          <div className="col" style={{ color: "black" }}>
            Date
          </div>
          <div className="col" style={{ color: "black" }}>
            Entry Reference
          </div>
          <div className="col-5" style={{ color: "black" }}>
            Description
          </div>
          <div className="col" style={{ color: "black" }}>
            Debit
          </div>
          <div className="col" style={{ color: "black" }}>
            Credit
          </div>
          <div className="col" style={{ color: "black" }}>
            Balance
          </div>
          <div className="col" style={{ color: "black" }}>
            Created By
          </div>
          <div className="col" style={{ color: "black" }}>
            Added In
          </div>
          <div className="col-auto"></div>
          <br />
          <br />
          {loading && (
            <div className="text-center">
              <div className="progress" style={{ height: "5px" }}>
                <div
                  className="progress-bar progress-bar-striped progress-bar-animated"
                  role="progressbar"
                  style={{ width: "100%" }}
                />
              </div>
            </div>
          )}
        </div>

        {rows.map((r, i) => (
          <div
            key={i}
            className="mb-2"
            style={{
              backgroundColor: !r.id ? theme.inputBg : theme.background,
            }}
          >
            <div className="row g-2 align-items-start">
              <div
                className="col p-2"
                style={{
                  borderColor: theme.inputBorder,
                  color: theme.text,
                }}
              >
                {i + 1}
              </div>
              <div className="col">
                {r.id ? (
                  <div
                    className="p-2"
                    style={{
                      borderColor: theme.inputBorder,
                      color: theme.text,
                    }}
                  >
                    {r.date}
                  </div>
                ) : (
                  <input
                    type="date"
                    className="form-control"
                    value={r.date || ""}
                    onChange={(e) => {
                      const nr = [...rows];
                      nr[i].date = e.target.value;
                      setRows(nr);
                    }}
                    style={{
                      background: theme.inputBg,
                      borderColor: errs[i]?.date
                        ? theme.error
                        : theme.inputBorder,
                      color: theme.text,
                    }}
                  />
                )}
              </div>

              <div className="col">
                {r.id ? (
                  <div
                    className="p-2"
                    style={{
                      borderColor: theme.inputBorder,
                      color: theme.text,
                    }}
                  >
                    {r.entry_reference}
                  </div>
                ) : (
                  ""
                )}
              </div>
              <div className="col-5">
                {r.id ? (
                  <div
                    className="p-2"
                    style={{
                      borderColor: theme.inputBorder,
                      color: theme.text,
                    }}
                  >
                    {r.desc}
                  </div>
                ) : (
                  <textarea
                    rows={1}
                    className="form-control"
                    value={r.desc}
                    onChange={(e) => {
                      const nr = [...rows];
                      nr[i].desc = e.target.value;
                      setRows(nr);
                    }}
                    style={{
                      background: theme.inputBg,
                      borderColor: theme.inputBorder,
                      color: theme.text,
                    }}
                  />
                )}
              </div>
              <div className="col">
                {r.id ? (
                  <div
                    className="p-2"
                    style={{
                      borderColor: theme.inputBorder,
                      color: theme.text,
                    }}
                  >
                    {r.debit}
                  </div>
                ) : (
                  <input
                    type="number"
                    className="form-control"
                    value={r.debit || ""}
                    onChange={(e) => {
                      const v = +e.target.value;
                      const nr = [...rows];
                      nr[i].debit = v;
                      nr[i].credit = 0;
                      setRows(nr);
                    }}
                    style={{
                      background: theme.inputBg,
                      borderColor: errs[i]?.dc
                        ? theme.error
                        : theme.inputBorder,
                      color: theme.text,
                    }}
                  />
                )}
              </div>

              <div className="col">
                {r.id ? (
                  <div
                    className="p-2"
                    style={{
                      borderColor: theme.inputBorder,
                      color: theme.text,
                    }}
                  >
                    {r.credit}
                  </div>
                ) : (
                  <input
                    className="form-control"
                    type="number"
                    value={r.credit || ""}
                    onChange={(e) => {
                      const v = +e.target.value;
                      const nr = [...rows];
                      nr[i].credit = v;
                      nr[i].debit = 0;
                      setRows(nr);
                    }}
                    style={{
                      background: theme.inputBg,
                      borderColor: errs[i]?.dc
                        ? theme.error
                        : theme.inputBorder,
                      color: theme.text,
                    }}
                  />
                )}
              </div>
              <div className="col">
                <div
                  className={!r.id ? "form-control " : "p-2"}
                  style={{
                    color: theme.text,
                    background: !r.id ? theme.inputBg : theme.background,
                    borderColor: !r.id ? theme.inputBg : theme.background,
                  }}
                >
                  {" "}
                  {calcRunning(i)}{" "}
                </div>
              </div>
              <div className="col">
                <div
                  className={!r.id ? "form-control " : "p-2"}
                  style={{
                    color: theme.text,
                    background: !r.id ? theme.inputBg : theme.background,
                    borderColor: !r.id ? theme.inputBg : theme.background,
                  }}
                >
                  {" "}
                  {r?.created_by_user?.name}{" "}
                </div>
              </div>
              <div className="col">
                <div
                  className={!r.id ? "form-control " : "p-2"}
                  style={{
                    color: theme.text,
                    background: !r.id ? theme.inputBg : theme.background,
                    borderColor: !r.id ? theme.inputBg : theme.background,
                  }}
                >
                  {new Date(r?.created_at).toLocaleDateString("en-GB")}
                </div>
              </div>
              <div className="col-auto d-flex align-items-center gap-1">
                {!r.id && (
                  <>
                    <button
                      onClick={() => {
                        const e = [...edit];
                        e[i] = !e[i];
                        setEdit(e);
                        if (e[i] === false) saveRow(i);
                      }}
                      className="btn p-1"
                      style={{
                        background: "transparent",
                        color: theme.background,
                        border: "none",
                      }}
                    >
                      {edit[i] ? <Save size={16} /> : <Pencil size={16} />}
                    </button>
                    <button
                      onClick={() => removeRow(i)}
                      className="btn p-1"
                      style={{
                        background: "transparent",
                        color: theme.error,
                        border: "none",
                      }}
                    >
                      <X size={16} />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div
        className="position-fixed bottom-0 w-100 px-4 py-3"
        style={{
          background: theme.background,
          borderTop: `1px solid ${theme.headerBorder}`,
          zIndex: 1060,
        }}
      >
        <div
          className="row text-center"
          style={{ color: theme.label, fontSize: 13 }}
        >
          <div className="col">
            <strong>Opening</strong>
            <br />
            {formatPKR(opening)}
          </div>
          <div className="col">
            <strong>Total Debit</strong>
            <br />
            {formatPKR(totalDebit)}
          </div>
          <div className="col">
            <strong>Total Credit</strong>
            <br />
            {formatPKR(totalCredit)}
          </div>
          <div className="col">
            <strong>Closing</strong>
            <br />
            {closingBalStr}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatementOffCanvas;
