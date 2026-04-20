
const Footer = () => {
  return (
    <footer className="bg-dark text-white text-center py-3 mt-4">
      <div className="container">
        <p className="mb-0">
          © {new Date().getFullYear()} My Portfolio. 
        </p>
        {/* <small>Made with ❤️ using React</small> */}
      </div>
    </footer>
  );
};

export default Footer;