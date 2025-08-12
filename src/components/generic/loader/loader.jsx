import "./loader.css";
const Loader = () => {
  return (
    <div
      className="d-flex justify-content-center align-items-center w-100"
      style={{ height: "100px" }}
    >
      <div className="spinner-border loader text-primary" role="status">
        <span className="sr-only"></span>
      </div>
    </div>
  );
};
export default Loader