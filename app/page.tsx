import SplitLayout from "./components/layout/SplitLayout";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import Footer from "./components/layout/Footer";

/**
 * Home Page
 * 
 * Main landing page that renders the portfolio content within a SplitLayout.
 * Sections are imported from the /sections directory for easy content editing.
 * 
 * NOTE: This is an async component to trigger the Next.js Loading boundary (loading.tsx).
 * This allows the premium "MM" writing animation to show on initial load and refresh.
 */
export default async function Home() {
    // Artificial delay to allow the intro loader to show his "writing" animation (2 seconds)
    await new Promise((resolve) => setTimeout(resolve, 2000));

    return (
        <SplitLayout>
            <About />
            <Experience />
            <Projects />
            <Contact />
            <Footer />
        </SplitLayout>
    );
}
