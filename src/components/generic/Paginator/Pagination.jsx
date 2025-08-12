import { getPageParam } from "@/utils/utils";


const Pagination = ({ links, decodeHtml, fetchLeads, setCurrentPage }) => {
  return (
    <div className="pagination" >
      {links.map((link, index) => (
        <span key={index}>
          {link.url ? (
            <a
              className={link.active ? "active" : ""}
              style={{
                padding: "10px 14px",
                cursor:"pointer",
                margin: "0 4px",
                border: "1px solid #ff663f",
                borderRadius: "4px",
                color: link.active ? "#fff" : "#ff663f",
                backgroundColor: link.active ? "#ff663f" : "#fff",
                textDecoration: "none",
                outline:"none",
                fontSize:"12px",
                transition: "background-color 0.3s, color 0.3s",
              }}
              onClick={() => {
                setCurrentPage(getPageParam(link.url));
                fetchLeads(link.url);
              }}
            >
              {decodeHtml(link.label)}
            </a>
          ) : (
            <span className="disabled" style={{
              padding: "10px 14px",
              cursor:"pointer",
              margin: "0 4px",
              border: "1px solid #ff663f",
              borderRadius: "4px",
              color: link.active ? "#fff" : "#ff663f",
              backgroundColor: link.active ? "#ff663f" : "#fff",
              textDecoration: "none",
              outline:"none",
              fontSize:"12px",
              transition: "background-color 0.3s, color 0.3s",
            }}>{decodeHtml(link.label)}</span>
          )}
        </span>
      ))}
    </div>
  );
};
export default Pagination;
