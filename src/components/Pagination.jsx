function Pagination({ pagination, onChangePage }) {
  // 如果 pagination 是 undefined 或 null，就先回傳 null (不渲染畫面)
  if (!pagination) return null;
  const handleClick = (e, page) => {
    e.preventDefault();
    onChangePage(page);
  };
  return (
    <nav aria-label="Page navigation example">
      <ul className="pagination justify-content-center">
        <li className={`page-item ${!pagination.has_pre && "disabled"}`}>
          <a
            className="page-link"
            href="#"
            aria-label="Privious"
            onClick={(e) => handleClick(e, pagination.current_page - 1)}
          >
            <span aria-hidden="true">&laquo;</span>
          </a>
        </li>
        {Array.from({ length: pagination.total_pages }, (_, index) => (
          <li
            className={`page-item ${pagination.current_page === index + 1 && "active"}`}
            key={`${index}_page`}
          >
            <a
              className="page-link"
              href="#"
              onClick={(e) => handleClick(e, index + 1)}
            >
              {index + 1}
            </a>
          </li>
        ))}
        <li className={`page-item ${!pagination.has_next && "disabled"}`}>
          <a
            className="page-link"
            href="#"
            aria-label="Next"
            onClick={(e) => handleClick(e, pagination.current_page + 1)}
          >
            <span aria-hidden="true">&laquo;</span>
          </a>
        </li>
      </ul>
    </nav>
  );
}

export default Pagination;
