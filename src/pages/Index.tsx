import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/landing/Hero";
import { ValueProps } from "@/components/landing/ValueProps";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <ValueProps />
      </main>
      
      {/* Simple Footer */}
      <footer className="border-t border-border-subtle bg-background py-8">
        <div className="container text-center text-sm text-muted-foreground">
          <p>© 2024 Tech-Speaker. Transform how you read research.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
