function Footer() {
const anio = new Date().getFullYear();

return (
    <footer className="footer">
    <p>
        © {anio} William oswaldo luna - ADSO 3223899 - 2026
    </p>
    <p className="footer__apis">
        Apis usadas:
        {' '}
        <a href="https://fakestoreapi.com" target="_blank" rel="noreferrer">Fake Store</a>
        {' · '}
        <a href="https://dummyjson.com" target="_blank" rel="noreferrer">DummyJSON</a>
    </p>
    </footer>
    );
}

export default Footer;