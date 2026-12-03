export default function ProjectCard({title,description,category,tags,emoji,isNew,link}) {
    return (
        <section className="cards">
            <div className="theme-card" data-card={category}>
                <span className="emohjs">{emoji}</span>
                {isNew&&<span className="badge">isnew</span>}
            </div>

            <div className="cardBody">
                <h1>{title}</h1>
                <p>{description}</p>
                <ul className="tag">
                    {
                        tags.map((ele) => (
                            <li key={ele}>{ele}</li>
                        ))
                    }
                </ul>
                <a href={link} className="card-link" target="_blank" rel="noreferrer">المشروع</a>
            </div>
        </section>
    )
}