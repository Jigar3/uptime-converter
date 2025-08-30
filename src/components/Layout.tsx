import type { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="text-center space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight flex items-center justify-center gap-2">
              <span className="text-2xl sm:text-3xl">⚡</span>
              Uptime Converter
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base px-2">
              Convert uptime percentages to meaningful downtime metrics across different time periods. 
              Perfect for understanding SLA impacts and maintenance windows.
            </p>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {children}
      </main>

      <footer className="border-t mt-16">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center text-sm text-muted-foreground">
            <p>
              Built with React, TypeScript, and Tailwind CSS. 
              Perfect for DevOps engineers, SREs, and system administrators.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}