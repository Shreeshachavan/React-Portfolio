
const ContactMe = () => {
  return (
    <div className="container py-5">

      {/* Center form box */}
      <div className="d-flex justify-content-center align-items-center">

        <div className="card shadow-lg p-4" style={{ width: "400px" }}>

          <h3 className="text-center mb-4">Contact Me</h3>

          <form>
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Email address</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Message</label>
              <textarea
                className="form-control"
                rows="4"
                placeholder="Write your message..."
                required
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary w-100">
              Send Message
            </button>
          </form>

        </div>
      </div>

    </div>
  );
};

export default ContactMe;