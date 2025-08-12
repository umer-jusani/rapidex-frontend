import { useState } from "react";

const Pagination = ({ totalPages, currentPage }) => {
  const [pageInput, setPageInput] = useState(currentPage || 1);

  return (
    
    <div className="pagination">
      <button 
        disabled={currentPage === 1} 
        onClick={() => goToPage(currentPage - 1)}
      >
        Previous
      </button>
      
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <button
          key={page}
          className={page === currentPage ? "active" : ""}
          onClick={() => goToPage(page)}
        >
          {page}
        </button>
      ))}
      
      <button
        disabled={currentPage === totalPages}
        onClick={() => goToPage(currentPage + 1)}
      >
        Next
      </button>
      
      <input
        type="number"
        min="1"
        max={totalPages}
        value={pageInput}
        onChange={(e) => setPageInput(Number(e.target.value))}
        onKeyDown={(e) => e.key === "Enter" && goToPage(pageInput)}
      />
    </div>
  );
};

export default Pagination;
