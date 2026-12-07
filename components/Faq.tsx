import * as React from 'react';

// Plain-text answers: rendered on the page and reused in the FAQPage JSON-LD,
// so the structured data always matches the visible content.
export const faqItems = [
  {
    question: "How do I add a visitor counter to my GitHub profile README?",
    answer: "Enter your GitHub username and profile repository (for example estruyf/estruyf) in the form above, pick the colors and style, and copy the Markdown snippet into the README.md of your profile repository. Every time someone views your profile, GitHub loads the badge and the count goes up."
  },
  {
    question: "Can I track views of a GitHub repository README?",
    answer: "Yes. Use username/repository as the path and paste the Markdown snippet into the README of that repository. Each repository gets its own counter, so you can see which projects get the most views."
  },
  {
    question: "Does the visitor badge work on websites and blogs?",
    answer: "Yes. Enter the full URL of your page, for example https://www.eliostruyf.com, and use the HTML or image URL snippet. The badge is a plain SVG image, so it works on any site, blog or documentation page that can show an image."
  },
  {
    question: "What is the difference between the total, daily and combined badges?",
    answer: "The total badge shows all hits since the badge was created. The daily badge shows the hits of today. The combined badge shows both numbers in one badge."
  },
  {
    question: "Can I see statistics for my visitor badge?",
    answer: "Yes. Every badge has a status page with the total hits and a visitor overview of the last two days, including browsers, countries and referring pages. When you support the project, the overview covers seven days."
  },
  {
    question: "Is Visitor Badge free?",
    answer: "Yes. Creating and using a visitor badge is free and does not need an account. The project is open source on GitHub and is kept running by sponsors and supporters."
  }
];

export const Faq: React.FunctionComponent = () => {
  return (
    <section className="mt-16 lg:mt-20 border-t border-line pt-12" aria-labelledby="faq-title">
      <h2 id="faq-title" className="font-heading text-2xl sm:text-3xl font-bold text-ink-900">
        Visitor counter FAQ
      </h2>
      <p className="mt-2 max-w-3xl text-base text-ink-500">
        Visitor Badge is a free hit counter for GitHub profiles, repository READMEs and websites. These are the questions people ask most.
      </p>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
        {faqItems.map(item => (
          <div key={item.question}>
            <h3 className="text-lg font-semibold text-ink-900">{item.question}</h3>
            <p className="mt-2 text-base text-ink-500">{item.answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
