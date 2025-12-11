"use client"

export function FooterSection() {
  return (
    <footer className="py-12 px-4 border-t-3 border-foreground">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12 pb-12 border-b-3 border-foreground">
          <span className="inline-block font-mono text-xs font-bold uppercase tracking-widest text-foreground mb-4">
            Section 9
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            CALLS TO <span className="px-2 bg-[var(--chart-1)] text-white">ACTION</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="border-3 border-foreground bg-card p-6 shadow-md">
              <h3 className="font-mono font-bold text-sm uppercase tracking-wider mb-3 text-foreground">
                For Students
              </h3>
              <p className="text-lg">choose employers who demonstrate long term commitment to hiring.</p>
            </div>
            <div className="border-3 border-foreground bg-card p-6 shadow-md">
              <h3 className="font-mono font-bold text-sm uppercase tracking-wider mb-3 text-foreground">For Voters</h3>
              <p className="text-lg">ask representatives to examine subsidy effectiveness.</p>
            </div>
            <div className="border-3 border-foreground bg-card p-6 shadow-md">
              <h3 className="font-mono font-bold text-sm uppercase tracking-wider mb-3 text-foreground">
                For Policy Makers
              </h3>
              <p className="text-lg">
                redesign incentives to promote real job creation, not endless cycles of temporary labour.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h3 className="font-mono font-bold text-lg mb-2">THE CO OP TRAP</h3>
            <p className="text-sm text-muted-foreground">
              An investigation into how subsidies shape the entry level job market.
            </p>
          </div>
          <div className="flex gap-6 text-sm">
            <a href="#pipeline" className="hover:underline transition-colors">
              Pipeline
            </a>
            <a href="#subsidies" className="hover:underline transition-colors">
              Subsidies
            </a>
            <a href="#examples" className="hover:underline transition-colors">
              Examples
            </a>
            <a href="#solutions" className="hover:underline transition-colors">
              Solutions
            </a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t-3 border-foreground">
          <h4 className="font-mono font-bold text-lg mb-6">WORKS CITED</h4>
          <div className="space-y-4 text-sm text-muted-foreground">
            <p className="pl-8 -indent-8">
              CEWIL Canada. (2023). <em>National Survey on Work-Integrated Learning Outcomes</em>. Co-operative
              Education and Work-Integrated Learning Canada. https://www.cewilcanada.ca/
            </p>
            <p className="pl-8 -indent-8">
              CEWIL Canada. (2023). <em>Employer Survey on Work-Integrated Learning</em>. Co-operative Education and
              Work-Integrated Learning Canada. https://www.cewilcanada.ca/
            </p>
            <p className="pl-8 -indent-8">
              Employment and Social Development Canada (ESDC). (2022).{" "}
              <em>Evaluation of the Canada Summer Jobs Program</em>. Government of Canada.
              https://www.canada.ca/en/employment-social-development.html
            </p>
            <p className="pl-8 -indent-8">
              Groq. (2024). <em>Careers - Internship Programs</em>. Groq, Inc. https://groq.com/careers/
            </p>
            <p className="pl-8 -indent-8">
              IBM. (2024). <em>IBM Careers - Student and Intern Programs</em>. International Business Machines
              Corporation. https://www.ibm.com/careers/
            </p>
            <p className="pl-8 -indent-8">
              Indeed Hiring Lab. (2024). <em>Canadian Labour Market Overview: Entry-Level Job Trends</em>. Indeed.
              https://www.hiringlab.org/
            </p>
            <p className="pl-8 -indent-8">
              National Association of Colleges and Employers (NACE). (2023). <em>Internship & Co-op Survey Report</em>.
              NACE. https://www.naceweb.org/
            </p>
            <p className="pl-8 -indent-8">
              Nokia. (2024). <em>Nokia Careers - Student Programs</em>. Nokia Corporation.
              https://www.nokia.com/careers/
            </p>
            <p className="pl-8 -indent-8">
              OECD. (2023). <em>Education at a Glance 2023: OECD Indicators</em>. Organisation for Economic Co-operation
              and Development. https://www.oecd.org/education/
            </p>
            <p className="pl-8 -indent-8">
              OECD. (2023). <em>Youth Employment Policy Review: Canada</em>. Organisation for Economic Co-operation and
              Development. https://www.oecd.org/employment/youth/
            </p>
            <p className="pl-8 -indent-8">
              Statistics Canada. (2024). <em>Labour Force Survey: Youth Unemployment Rates</em>. Government of Canada.
              https://www.statcan.gc.ca/
            </p>
            <p className="pl-8 -indent-8">
              Statistics Canada. (2024-2025). <em>Labour Force Survey: Entry-Level Job Postings Analysis</em>.
              Government of Canada. https://www.statcan.gc.ca/
            </p>
            <p className="pl-8 -indent-8">
              TechTalent.ca. (2024). <em>Shopify 2025 Internship Program Announcement</em>. TechTalent Canada.
              https://www.techtalent.ca/
            </p>
            <p className="pl-8 -indent-8">
              University of Waterloo. (2024). <em>Co-operative Education Annual Statistics Report</em>. University of
              Waterloo Co-operative and Experiential Education. https://uwaterloo.ca/co-operative-education/
            </p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border text-center text-sm text-muted-foreground">
          <p>© 2025 The Co Op Trap. All data sourced from publicly available reports and statistics.</p>
        </div>
      </div>
    </footer>
  )
}
