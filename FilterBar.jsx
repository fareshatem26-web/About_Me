import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard"; 
import FilterBar from "./FilterBar";
import { useState } from "react";

export default function Projects() {
    const [active, setActive] = useState("All")
    const filtersCategorys = ["All", "موبايل", "ويب", "UI/UX"]
    
    const after_filter = active === "All" ? projects :
        projects.filter((ele) => (
            ele.category===active
        ))

    return (
        <section id="projects" className="section">
            <div className="section-title">
                <h4>مشاريعي</h4>
                <h2>أبرز المشاريع</h2>
                <p>مجموعة من المشاريع التي قمت بتنفيذها باستخدام React.</p>
            </div>
            
            <FilterBar 
                categories={filtersCategorys} 
                active={active} 
                onChange={setActive} 
            />

            <div className="section-cards">
                {
                    after_filter.map((project) => (
                        <ProjectCard
                            key={project.id}
                            title={project.title}
                            description={project.description}
                            category={project.category}
                            tags={project.tags}
                            emoji={project.emoji}
                            isNew={project.isNew}
                            link={project.link}
                        />
                    ))
                }
            </div>
        </section>
    )
}