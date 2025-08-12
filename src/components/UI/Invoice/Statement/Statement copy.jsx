"use client";

import React, { useEffect, useState } from "react";
import { X, Pencil, Save } from "lucide-react";
import {
  destroyStatementApi,
  getStatementsApi,
  storeStatementApi,
  updateStatementApi,
} from "@/app/api/invoice/statement/statementApi";

const themes = {
  darkPurple: {
    background: "#2C1241",
    headerBorder: "#3C1A57",
    inputBg: "#3B1C57",
    inputBorder: "#F56A00",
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

const StatementOffCanvas = ({
  isOpen,
  onClose,
  amount,
  receivedAmount = 0,
  themeName = "darkPurple",
  invoiceId,
}) => {
  const theme = themes[themeName] || themes.darkPurple;
  const [rows, setRows] = useState([]);
  const [edit, setEdit] = useState([]);
  const [errs, setErrs] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen && invoiceId) fetchRows();
  }, [isOpen, invoiceId]);

  const fetchRows = async () => {
    try {
      setLoading(true);
      const res = await getStatementsApi(invoiceId);
      console.log("Fetched rows:", res?.data);
      const sorted = (res?.data || [])
        .map((r) => ({
          ...r,
          date: new Date(r.date).toISOString().split("T")[0], // Format date to YYYY-MM-DD
          debit: r.transaction_type==1 ? +r.value : 0,
          credit: r.transaction_type==2 ? +r.value : 0,
          desc: r.narration || "",
        }))
        .sort((a, b) => new Date(a.date) - new Date(b.date));
      setRows(sorted);
      setEdit(sorted.map(() => false));
      setErrs(sorted.map(() => ({ })));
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
    setRows([...rows, { date: "", desc: "", debit: 0, credit: 0 }]);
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
      if (row.id) await updateStatementApi(payload, invoiceId, row.id);
      else await storeStatementApi(payload, invoiceId );
      fetchRows();
    } catch (e) {
      console.error(e);
    }
  };

  const removeRow = async (i) => {
    const r = rows[i];
    if (r.id) {
      if (!confirm("Delete this entry?")) return;
      await destroyStatementApi(invoiceId, r.id);
    }
    const newRows = rows.filter((_, idx) => idx !== i);
    setRows(newRows);
    setEdit(edit.filter((_, idx) => idx !== i));
    setErrs(errs.filter((_, idx) => idx !== i));
  };

  const opening = amount - receivedAmount;
  const calcRunning = (idx) => {
    let bal = opening;
    for (let i = 0; i <= idx; i++) {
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
    <div className={`offcanvas offcanvas-end ${isOpen ? "show" : ""}`} style={{ visibility: isOpen ? "visible" : "hidden", width: "100%", background: theme.background, color: theme.text, fontSize: 13, fontFamily: "Inter, sans-serif", boxShadow: "-10px 0 25px rgba(0,0,0,0.6)", zIndex: 1050 }}>
      <div className="offcanvas-header px-4 py-3" style={{ borderBottom: `1px solid ${theme.headerBorder}` }}>
        <span>🧾 Ledger Statement</span>
        <button onClick={onClose} className="btn p-0" style={{ background: "transparent", color: theme.label }}><X size={18} /></button>
      </div>

      <div className="offcanvas-body px-4 py-3" style={{ paddingBottom: 120 }}>
        <div className="mb-3 d-flex justify-content-between">
          <div>
            <div style={{ fontSize: 11, color: theme.label }}>OPENING BALANCE (Dr)</div>
            <div style={{ fontSize: 16, fontWeight: 600 }}>{formatPKR(opening)}</div>
          </div>
          <div>
            <div style={{ fontSize: 11, color: theme.label }}>CURRENT BALANCE</div>
            <div style={{ fontSize: 16, fontWeight: 600 }}>{closingBalStr}</div>
          </div>
        </div>

        <div className="d-flex justify-content-between align-items-center mb-2">
          <strong>Entries</strong>
          <button className="btn btn-sm" style={{ background: theme.accent, color: "#fff" }} onClick={addRow}>+ Add</button>
        </div>

        <div className="row g-2 mb-2 px-2" style={{ fontWeight: "bold", color: theme.label }}>
          <div className="col">Date</div>
          <div className="col-5">Description</div>
          <div className="col">Debit</div>
          <div className="col">Credit</div>
          <div className="col">Balance</div>
          <div className="col-auto"></div>
        </div>

        {loading ? (
          <div className="text-center py-5"><div className="spinner-border" style={{ color: theme.accent }} /></div>
        ) : rows.map((r, i) => (
          <div key={i} className="mb-2">
            <div className="row g-2 align-items-start">
              <div className="col">
                <input type="date" className="form-control" disabled={!edit[i]} value={r.date || ""} onChange={(e) => { const nr = [...rows]; nr[i].date = e.target.value; setRows(nr); }} style={{ background: theme.inputBg, borderColor: errs[i]?.date ? theme.error : theme.inputBorder, color: theme.text }} />
              </div>
              <div className="col-5">
                <textarea rows={1} className="form-control" disabled={!edit[i]} value={r.desc} onChange={(e) => { const nr = [...rows]; nr[i].desc = e.target.value; setRows(nr); }} style={{ background: theme.inputBg, borderColor: theme.inputBorder, color: theme.text }} />
              </div>
              <div className="col">
                <input type="number" className="form-control" disabled={!edit[i]} value={r.debit || ""} onChange={(e) => { const v = +e.target.value; const nr = [...rows]; nr[i].debit = v; nr[i].credit = 0; setRows(nr); }} style={{ background: theme.inputBg, borderColor: errs[i]?.dc ? theme.error : theme.inputBorder, color: theme.text }} />
              </div>
              <div className="col">
                <input type="number" className="form-control" disabled={!edit[i]} value={r.credit || ""} onChange={(e) => { const v = +e.target.value; const nr = [...rows]; nr[i].credit = v; nr[i].debit = 0; setRows(nr); }} style={{ background: theme.inputBg, borderColor: errs[i]?.dc ? theme.error : theme.inputBorder, color: theme.text }} />
              </div>
              <div className="col">
                <input type="text" className="form-control" disabled value={calcRunning(i)} style={{ background: theme.inputBg, borderColor: theme.inputBorder, color: theme.text }} />
              </div>
              <div className="col-auto d-flex align-items-center gap-1">
                <button onClick={() => { const e = [...edit]; e[i] = !e[i]; setEdit(e); if (e[i] === false) saveRow(i); }} className="btn p-1" style={{ background: "transparent", color: theme.accent, border: "none" }}>{edit[i] ? <Save size={16} /> : <Pencil size={16} />}</button>
                <button onClick={() => removeRow(i)} className="btn p-1" style={{ background: "transparent", color: theme.error, border: "none" }}><X size={16} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="position-fixed bottom-0 w-100 px-4 py-3" style={{ background: theme.background, borderTop: `1px solid ${theme.headerBorder}`, zIndex: 1060 }}>
        <div className="row text-center" style={{ color: theme.label, fontSize: 13 }}>
          <div className="col"><strong>Opening</strong><br />{formatPKR(opening)}</div>
          <div className="col"><strong>Total Debit</strong><br />{formatPKR(totalDebit)}</div>
          <div className="col"><strong>Total Credit</strong><br />{formatPKR(totalCredit)}</div>
          <div className="col"><strong>Closing</strong><br />{closingBalStr}</div>
        </div>
      </div>
    </div>
  );
};

export default StatementOffCanvas;
