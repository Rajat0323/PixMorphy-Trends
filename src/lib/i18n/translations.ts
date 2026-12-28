const labels = {
    siteTagline: "GenAI career guides",
    navHome: "Home",
    navBlog: "Blog",
    navQuery: "Career Q&A",
    navContact: "Contact",
    navMenu: "Menu",
    navSearch: "Search posts",
    navBlogsBtn: "All guides",
    footerDesc:
      "Practical career guidance, learning paths, and clear technology explainers for students and early-career professionals.",
    footerTrust: "Trust",
    footerCategories: "Career Blogs",
    footerAbout: "About",
    footerContact: "Contact",
    footerEditorial: "Editorial Policy",
    footerPrivacy: "Privacy Policy",
    footerRss: "RSS Feed",
    footerAllBlogs: "All Blogs",
    footerCareer: "Career Guides",
    footerGovtToIt: "Govt Exam to IT",
    footerSalaryJourney: "Compare roles and pay",
    footerRights: "All rights reserved.",
    blogSearchResults: "{count} articles found",
    shareWhatsapp: "WhatsApp",
    shareFacebook: "Facebook",
    shareTelegram: "Telegram",
    shareX: "X",
    postUpdatedPrefix: "Updated",
    homeEyebrow: "For students and career switchers in India",
    homeTitle: "How do you become a GenAI engineer?",
    homeP1: "I started in RPA and now work in GenAI. I share what I’ve learned about choosing skills, building projects and explaining engineering decisions in interviews.",
    homeP2:
      "Understand the work, practice with a project, and prepare to apply. Guides explain useful resources, limitations, and what you can verify for yourself.",
    homeP3:
      "No job, salary, or timeline guarantees—just useful information you can assess against your own goals and circumstances.",
    homeAskQuery: "Ask a Question",
    homeBlogEyebrow: "Blog",
    homeBlogTitle: "Latest career and AI guides",
    homeBlogDesc: "Useful reads on learning paths, entry roles, projects, and how to evaluate salary information.",
    homeViewAll: "View all {count} blogs →",
    queryEyebrow: "Ask a Question",
    queryTitle: "Have a career, AI or study related question?",
    queryDesc: "Fill the form below — your message will reach us directly.",
    querySuccess: "Thank you! Your question has been sent. We will reply soon.",
    formName: "Your Name",
    formNamePlaceholder: "Enter your name",
    formEmail: "Email",
    formEmailPlaceholder: "you@email.com",
    formMessage: "Your Question / Message",
    formMessagePlaceholder:
      "Write your question about career, jobs, AI, study or any topic...",
    formSubmit: "Send Question",
    formSubmitting: "Sending...",
    formSuccess: "Thank you! Your message has been sent.",
    formError: "Something went wrong. Please try again or email via Contact page.",
    formMailtoHint:
      "Your email app should open — tap Send and your message will reach us directly.",
    formDirectEmail: "Or email directly:",
    blogHome: "Home",
    blogTitle: "Blog",
    blogEyebrow: "Blog Archive",
    blogHeading: "Career and AI guides",
    blogDesc:
      "Find articles on first roles, learning applied AI, portfolio projects, and career transitions.",
    blogAllCount: "Guides ({count})",
    blogSearchPlaceholder: "Search by title, topic or keyword...",
    postFaqEyebrow: "FAQ",
    postFaqTitle: "Common Reader Questions",
    postFaqDesc: "Quick questions and simple answers related to this topic.",
    postRelatedEyebrow: "Related",
    postRelatedTitle: "More Articles on This Topic",
    postRelatedDesc: "If this article helped, check these related posts too.",
    postLatest: "Latest Posts",
    postCategories: "Categories",
    postInternalLinks: "Related Links",
    postQueryEyebrow: "Ask a Question",
    postQueryTitle: "Send your question on this topic",
    postQueryDesc:
      "Fill the form below — your message reaches us directly. Detailed reply as blog or video.",
    postUpdated: "Updated",
    contactEyebrow: "Contact",
    contactTitle: "Contact for questions, feedback or collaboration",
    contactDesc: "Email directly for career, AI, study or any related topic.",
    contactEmailLabel: "Email",
    contactEmailHint: "Click to send email directly — any reader can reach out.",
    contactResponseTime: "Estimated response time: 24 to 48 hours",
    contactFormLink: "For quick questions, the homepage form is also available.",
    contactFormLinkText: "Homepage form",
    shareLabel: "Share",
    adSponsored: "Sponsored content",
    adSidebar: "Desktop sidebar ad",
    notFoundTitle: "Page not found",
    notFoundDesc:
      "This URL does not exist or has moved. Continue from the homepage or blog archive.",
    notFoundHome: "Go Home",
    notFoundBlog: "Browse Blog",
} as const;

type TranslationKey = keyof typeof labels;

export function tr(key: TranslationKey, vars?: Record<string, string | number>) {
  let text: string = labels[key];
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      text = text.replace(`{${k}}`, String(v));
    }
  }
  return text;
}

export function getNavLabel(id: string) {
  const map: Record<string, TranslationKey> = {
    home: "navHome",
    blog: "navBlog",
    query: "navQuery",
    contact: "navContact",
  };
  const key = map[id];
  return key ? tr(key) : id;
}
