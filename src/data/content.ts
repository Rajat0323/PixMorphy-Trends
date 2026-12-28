import { careerPosts } from "./career-posts";
import type { Category, NavItem, Post } from "./types";

export type { Category, Faq, Post } from "./types";
export { careerPosts } from "./career-posts";

export const siteConfig = {
  name: "PixMorphy",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.pixmorphy.in",
  description:
    "Learn how to become a GenAI engineer in India. Explore student roadmaps, hands-on projects and practical lessons from a career switch from RPA to AI.",
  homepageTitle: "How to Become a GenAI Engineer in India | PixMorphy",
  homepageKeywords: ["GenAI career roadmap", "AI projects for students", "AI engineer salary in India", "RPA to GenAI"],
  contactEmail: "",
  partnershipsEmail: "",
  telegramBotUsername: process.env.NEXT_PUBLIC_TELEGRAM_BOT_USERNAME ?? "pixmorphy1_bot",
  socialLinks: [
    "https://x.com/pixmorphy",
    "https://www.instagram.com/pixmorphy",
  ],
  nav: [
    { id: "home", href: "/" },
    { id: "blog", href: "/blog" },
    { id: "query", href: "/#query" },
    { id: "contact", href: "/contact" },
  ] satisfies NavItem[],
  categories: [
    { name: "All guides", href: "/blog" },
    { name: "Career guides", href: "/category/career" },
    {
      name: "From exam preparation to IT",
      href: "/blog/sarkari-naukri-chhod-it-job-kaise-paye-2026-hindi",
    },
    {
      name: "AI Salary Research Guide",
      href: "/blog/ai-engineer-salary-india-2026-real-journey",
    },
  ] satisfies Category[],
};

export const posts: Post[] = [
  {
    slug: "rag-evaluation-for-beginners",
    title: "How to Evaluate a RAG Pipeline With Five Test Questions",
    excerpt: "Use a fictional help desk policy to calculate retrieval hit rate, catch unsupported answers and decide what to fix before changing your model.",
    author: "PixMorphy Editorial Team", publishedAt: "2026-12-28",
    category: "Career", readTime: "4 min read", layoutVariant: "roadmap",
    imageSrc: "/images/blog/ai-career-rag-architecture.png",
    imageAlt: "Retrieval and generation stages in a RAG application",
    featuredLabel: "Portfolio exercise", heroAccent: "from-blue-600 to-indigo-700",
    keywords: ["RAG evaluation", "retrieval hit rate", "RAG project"],
    sections: [
      { heading: "Start with a question the system should decline", paragraphs: [
        "Can a contractor borrow a laptop for a month? A retrieval-augmented generation (RAG) app can produce a convincing answer from a document about employees. If the policy says nothing about contractors, even a perfectly quoted employee rule is the wrong answer.",
        "In this exercise, you will test the search step separately from the answer step. Use any retrieval app that lets you see the passages sent to the model. You can also score the sample run below in a spreadsheet."
      ] },
      { heading: "Create three short documents", paragraphs: ["Save these fictional policies as separate files. Keep the IDs in the filenames so you can tell which passage came back."], bullets: [
        "A — Equipment. Employees can borrow a laptop for up to 14 days. Extensions require approval from the equipment desk.",
        "B — Returns. Return borrowed equipment to reception before 5 pm on the due date. Keep the receipt.",
        "C — Remote access. Temporary remote access lasts 30 days. Ask the service desk to renew it."
      ] },
      { heading: "Write the answer key before running a search", paragraphs: ["Create columns for the question, expected document, expected answer, first two retrieved IDs, actual answer and verdict. Leave the last three blank until you run the test."], bullets: [
        "Q1. How long can an employee keep a borrowed laptop? A, up to 14 days.",
        "Q2. Who approves extra borrowing time? A, the equipment desk.",
        "Q3. Where do I take the device back? B, reception.",
        "Q4. How long does temporary remote access last? C, 30 days.",
        "Q5. Can contractors borrow a laptop for a month? No supporting document. The policy does not say."
      ] },
      { heading: "Score a sample run by hand", paragraphs: [
        "Suppose the first two results are A and B for Q1, C and B for Q2, A and B for Q3, and C and A for Q4. The expected document appears in the top two for Q1, Q3 and Q4. The hit rate at two is 3 divided by 4, or 75%. At rank one alone, only Q1 and Q4 pass, giving 50%.",
        "Score Q5 separately because there is no correct passage to retrieve. Suppose the model replies that contractors get 30 days. That is an unsupported answer even if C was retrieved. A correct response should say that contractor eligibility is unspecified.",
        "For a second score, imagine the model gets Q1 and Q4 right, directs Q2 to the service desk, sends Q3 to the equipment desk and invents the Q5 rule. That gives two correct, supported answers out of five. Q3 is especially useful because the right passage reached the model and it still chose the wrong location."
      ] },
      { heading: "Change one thing and run the same questions again", paragraphs: [
        "For Q2, try adding a descriptive heading such as Laptop loan extensions to document A. Record whether A moves into the top two and whether the change hurts Q1. For Q3, keep the retrieved passages fixed and ask the model to quote the return instruction before answering. Compare the new answer with the original.",
        "For Q5, require a sentence that explicitly covers the person named in the question. If no sentence qualifies, ask the system to flag the issue for human review. Then try a new question about an intern to see if the rule transfers."
      ] },
      { heading: "Turn the test into an interview example", paragraphs: [
        "Save the three files, the answer key, the model and retrieval settings, and a before-and-after results sheet. Highlight one retrieval miss and one wrong answer despite a successful search. Explain which change helped each case.",
        "These five questions are teaching examples. Before drawing conclusions about real users, add unseen questions with paraphrases, conflicting dates and missing facts. Keep the unseen questions separate while you tune the system."
      ] }
    ],
    faq: [{question: "Why exclude Q5 from retrieval hit rate?", answer: "There is no relevant document to find. Test whether the system declines to invent an answer instead."}],
    relatedSlugs: ["ai-career-kaise-shuru-kare-beginners-roadmap-2026-hindi","generative-ai-courses-engineering-students-roadmap-2026-hindi"],
    internalLinks: [{label: "Score a document extraction project", href: "/invoice-ai-project"}, {label: "Plan an agentic AI project", href: "/blog/agentic-ai-engineer-roadmap-2026"}]
  },
  ...careerPosts,
];

export const featuredPosts = [...posts]
  .sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  )
  .slice(0, 3);

export const authors = {
  "PixMorphy Editorial Team": {
    role: "PixMorphy Editorial Team",
    bio: "PixMorphy publishes practical guides on careers, software, automation, and AI. Articles are reviewed for accuracy, privacy, and clear sourcing.",
    jobTitle: "Editorial team",
    knowsAbout: [
      "AI Engineering",
      "Career Transition India",
      "B.Tech Fresher Jobs",
      "Government Exam to IT",
      "Career Planning",
    ],
  },
};

export function getPostBySlug(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function getRelatedPosts(slugs: string[]) {
  return posts.filter((post) => slugs.includes(post.slug));
}
