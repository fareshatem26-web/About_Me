import { useState,useEffect} from "react"

const LINKS = [
    {id: "home", label: "الرئيسية"},
    {id: "about", label: "عني"},
    {id: "projects", label: "المشاريع"},
    {id: "blog", label: "المدونة"},
    {id: "contact", label: "تواصل"}
]

export default function Navbar() {
    const [theme, setTheme] = useState("dark")

    useEffect(() => {
        document.body.setAttribute('data-theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        if (theme === "dark") {
            setTheme("light")
        }
        else {
            setTheme("dark")
        }
    }
    return (
        <header className="logo">
            <div className="name-logo">
                <h1>{"<DevPortfolio />"}</h1>
            </div>
            <nav>
                {
                    LINKS.map((ele) => (
                        <a key={ele.id} href={`#${ele.id}`}>{ele.label}</a>
                    ))
                }
            </nav>
            <button className="btn" onClick={toggleTheme}>
                {theme === 'dark' ? '☀️' : '🌙'}
            </button>
        </header>
    )
}