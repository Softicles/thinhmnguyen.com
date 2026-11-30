import { Background } from "../components/Background";
import { HeroSection } from "../components/HeroSection";
import { AboutSection } from "../components/AboutSection";
import { ProjectsSection } from "../components/ProjectsSection";
import { ThemeToggle } from "../components/ThemeToggle";

export const Home = () => {
    return (
        <div className="min-h-screen bg-background text-foreground overflow-x-hidden ">
            {/*Theme Toggle*/}
            <ThemeToggle />
            {/*Background Effects*/}
            <Background />
            {/*Main Content*/}
            <HeroSection />
            <AboutSection />
            <ProjectsSection />
        </div>
    );
};
