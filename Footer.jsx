export default function Footer() {
    let year = new Date().getFullYear();
    return (
        <footer className="footer">
            <div className="logo">
                <h1>{"<DevPortfolio />"}</h1>
            </div>
            <div className="info">
                © {year} جميع الحقوق محفوظة | تم التطوير بحب بواسطة فارس 💻
            </div>
            <div className="social-links">
                    <a href="https://github.com/" target="_blank" rel="noreferrer">
                        GitHub
                    </a>
                    <a href="https://linkedin.com/in/" target="_blank" rel="noreferrer">
                        LinkedIn
                    </a>
                    <a href="mailto:your-email@gmail.com">
                        Email
                    </a>
                </div>
        </footer>
    )
}