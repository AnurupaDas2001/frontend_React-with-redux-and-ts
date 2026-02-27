import { useParams } from "react-router-dom";

const Certificate = () => {
  const { id } = useParams();

  return (
    <div style={{ padding: 40 }}>
      <h1>Certificate of Completion</h1>
      <p>Course ID: {id}</p>

      <button onClick={() => window.print()}>
        Download Certificate
      </button>
    </div>
  );
};

export default Certificate;