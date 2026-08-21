import loading from "./spinner.gif";

export function Spinner() {
  return (
    <div className="text-center">
      <img src={loading} alt="loading" />
    </div>
  );
}

export default Spinner;
