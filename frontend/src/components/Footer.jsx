function Footer(){
    return (
    <footer className="bg-dark text-white py-4 mt-5">
      <div className="container text-center">
        <p className="mb-1">
          © {new Date().getFullYear()} Recuperatorio de DDS
        </p>
        <p className="mb-0">
          Hecho con ❤️ usando React + Bootstrap
        </p>
      </div>
    </footer>
  );
}

export default Footer