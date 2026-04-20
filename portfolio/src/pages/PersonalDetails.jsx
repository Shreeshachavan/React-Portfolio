
const PersonalDetails = () => {
  return (
    <div className="container mt-4 d-flex justify-content-center">
      
      <div className="card shadow p-4" style={{ width: "400px" }}>
        <h3 className="text-center mb-3">Personal Details</h3>

        <ul className="list-group list-group-flush">
          <li className="list-group-item">
            <strong>Name:</strong> Shreesha Rajesh Chavan
          </li>

          <li className="list-group-item">
            <strong>Father's Name:</strong> Rajesh Chavan
          </li>

          <li className="list-group-item">
            <strong>Mother's Name:</strong> Vidya Chavan
          </li>

          <li className="list-group-item">
            <strong>Education:</strong>
            <br />
            🎓 10th - (77%)
            <br />
            🎓 12th - (76%)
            <br />
            🎓 Graduation - (78%)
          </li>

          <li className="list-group-item">
            <strong>Address:</strong> A/P Warunji Tal. Karad, Dist. Satara
          </li>

          <li className="list-group-item">
            <strong>Contact:</strong>1234567890
          </li>
        </ul>
      </div>

    </div>
  );
};

export default PersonalDetails;