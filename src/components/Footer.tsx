import React from "react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-background border-t border-border py-6">
      <div className="container mx-auto px-4 text-center">
        <p className="text-muted-foreground text-sm">
          Made with ❤️ by{" "}
          <a 
            href="https://github.com/jakariyaa/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            Jakariya Abbas
          </a>
        </p>
      </div>
    </footer>
  );
};