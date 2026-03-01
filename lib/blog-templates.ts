import type { ElementType } from 'react'
import {
    FileText, List, Target, TrendingUp, Scale, GraduationCap,
    BookOpen, MessageSquare, Newspaper, Users, CheckSquare, Eye,
    XCircle, Lightbulb, Rocket, Calendar, Award
} from 'lucide-react'

export interface BlogTemplate {
    id: string
    name: string
    description: string
    icon: ElementType
    structure: {
        introduction: string
        sections: {
            title: string
            contentType: string
            guidelines: string[]
        }[]
        conclusion: string
    }
    tone: 'professional' | 'casual' | 'technical' | 'conversational' | 'authoritative'
    idealLength: string
    bestFor: string[]
    seoFocus: string
    exampleTopics: string[]
}

export const BLOG_TEMPLATES: BlogTemplate[] = [
    {
        id: 'how-to-guide',
        name: 'How-To Guide',
        description: 'Step-by-step instructional content that teaches readers how to accomplish something',
        icon: GraduationCap,
        structure: {
            introduction: 'Hook with problem statement, explain what readers will learn, preview the steps',
            sections: [
                {
                    title: 'Prerequisites/What You Need',
                    contentType: 'bullet-list',
                    guidelines: ['List required tools, skills, or resources', 'Set expectations for difficulty level']
                },
                {
                    title: 'Step-by-Step Instructions',
                    contentType: 'numbered-steps',
                    guidelines: ['Clear, actionable steps', 'Include screenshots/examples', 'Explain why each step matters', 'Add tips and warnings']
                },
                {
                    title: 'Common Mistakes to Avoid',
                    contentType: 'bullet-list',
                    guidelines: ['List typical pitfalls', 'Explain how to avoid them']
                },
                {
                    title: 'Troubleshooting',
                    contentType: 'faq-style',
                    guidelines: ['Address common issues', 'Provide solutions']
                }
            ],
            conclusion: 'Recap what was learned, next steps, related resources'
        },
        tone: 'professional',
        idealLength: '1200-1800 words',
        bestFor: ['Tutorials', 'Instructions', 'Skill-building', 'Technical guides'],
        seoFocus: 'Long-tail keywords with "how to"',
        exampleTopics: [
            'How to Set Up Google Analytics 4 in 2026',
            'How to Write SEO-Optimized Blog Posts with AI',
            'How to Build a SaaS MVP in 30 Days'
        ]
    },

    {
        id: 'listicle',
        name: 'Listicle (Top 10, Best Of)',
        description: 'Numbered list format showcasing top items, tools, tips, or strategies',
        icon: List,
        structure: {
            introduction: 'Why this list matters, criteria for selection, quick overview',
            sections: [
                {
                    title: 'Individual List Items (5-15 items)',
                    contentType: 'numbered-items',
                    guidelines: [
                        'Each item gets H3 heading with descriptive title',
                        'Brief overview paragraph',
                        'Key features/benefits',
                        'Pros and cons (if applicable)',
                        'Pricing or availability',
                        'Screenshot or image for each'
                    ]
                },
                {
                    title: 'Comparison Summary',
                    contentType: 'table',
                    guidelines: ['Quick comparison table of all items', 'Highlight key differences']
                }
            ],
            conclusion: 'Final verdict, recommendations for different use cases, call to action'
        },
        tone: 'conversational',
        idealLength: '1500-2500 words',
        bestFor: ['Product reviews', 'Tool comparisons', 'Resource roundups', 'Recommendations'],
        seoFocus: 'Keywords with numbers (Top 10, Best 15)',
        exampleTopics: [
            'Top 10 AI Writing Tools for Content Creators in 2026',
            'Best 15 WordPress Plugins for SEO',
            '7 Marketing Strategies That Actually Work'
        ]
    },

    {
        id: 'case-study',
        name: 'Case Study',
        description: 'In-depth analysis of a real-world example with results and takeaways',
        icon: Target,
        structure: {
            introduction: 'Company/person background, initial challenge, stakes involved',
            sections: [
                {
                    title: 'The Challenge',
                    contentType: 'narrative',
                    guidelines: ['Detail the problem', 'Quantify the pain points', 'Explain why it mattered']
                },
                {
                    title: 'The Solution',
                    contentType: 'descriptive',
                    guidelines: ['What approach was taken', 'Why this strategy was chosen', 'Implementation timeline']
                },
                {
                    title: 'The Process',
                    contentType: 'chronological',
                    guidelines: ['Step-by-step what happened', 'Challenges faced', 'Adjustments made']
                },
                {
                    title: 'Results & Metrics',
                    contentType: 'data-driven',
                    guidelines: ['Specific numbers and statistics', 'Before/after comparison', 'ROI analysis', 'Visual charts/graphs']
                },
                {
                    title: 'Key Takeaways',
                    contentType: 'bullet-list',
                    guidelines: ['Actionable lessons', 'What worked', 'What didn\'t work', 'Recommendations']
                }
            ],
            conclusion: 'Summary of success, how readers can apply these lessons'
        },
        tone: 'professional',
        idealLength: '1800-2500 words',
        bestFor: ['Success stories', 'Client work', 'Business results', 'Strategy analysis'],
        seoFocus: 'Brand name + "case study"',
        exampleTopics: [
            'How Company X Increased Conversions by 300% with AI',
            'Case Study: From $0 to $100K MRR in 6 Months',
            'How We Scaled Our Blog Traffic to 1M Monthly Visitors'
        ]
    },

    {
        id: 'problem-solution',
        name: 'Problem-Solution',
        description: 'Identify a pain point and provide comprehensive solutions',
        icon: Target,
        structure: {
            introduction: 'Identify the problem, relate to reader pain, promise a solution',
            sections: [
                {
                    title: 'Understanding the Problem',
                    contentType: 'analytical',
                    guidelines: ['Deep dive into the issue', 'Why it happens', 'Who it affects', 'Cost of inaction']
                },
                {
                    title: 'Why Traditional Solutions Fail',
                    contentType: 'critical-analysis',
                    guidelines: ['Common approaches', 'Why they don\'t work', 'Misconceptions']
                },
                {
                    title: 'The Solution Framework',
                    contentType: 'structured-approach',
                    guidelines: ['Your recommended solution', 'Why it works', 'Step-by-step implementation']
                },
                {
                    title: 'Real-World Examples',
                    contentType: 'case-examples',
                    guidelines: ['Success stories', 'Before/after scenarios']
                }
            ],
            conclusion: 'Action plan, next steps, resources'
        },
        tone: 'authoritative',
        idealLength: '1200-1800 words',
        bestFor: ['Thought leadership', 'Consulting topics', 'Business advice'],
        seoFocus: 'Problem keywords + solution',
        exampleTopics: [
            'Why Your Content Marketing Isn\'t Working (And How to Fix It)',
            'The Real Reason Your SaaS Isn\'t Growing',
            'Solving the Blog Consistency Problem Once and For All'
        ]
    },

    {
        id: 'comparison',
        name: 'Comparison/Review',
        description: 'Side-by-side comparison of products, services, or approaches',
        icon: Scale,
        structure: {
            introduction: 'What\'s being compared, why it matters, methodology',
            sections: [
                {
                    title: 'Overview of Each Option',
                    contentType: 'summary-blocks',
                    guidelines: ['Brief intro to each option', 'Target audience', 'Key differentiators']
                },
                {
                    title: 'Feature Comparison',
                    contentType: 'detailed-comparison',
                    guidelines: [
                        'Side-by-side feature analysis',
                        'Pricing breakdown',
                        'Use case scenarios',
                        'Pros and cons for each'
                    ]
                },
                {
                    title: 'Performance & User Experience',
                    contentType: 'evaluative',
                    guidelines: ['Real-world testing', 'Speed/reliability', 'Customer support', 'User reviews']
                },
                {
                    title: 'Which Should You Choose?',
                    contentType: 'recommendation-matrix',
                    guidelines: ['Best for different scenarios', 'Decision framework', 'Final verdict']
                }
            ],
            conclusion: 'Summary recommendation, alternative options'
        },
        tone: 'professional',
        idealLength: '2000-3000 words',
        bestFor: ['Product comparisons', 'Software reviews', 'Service evaluations'],
        seoFocus: 'Brand A vs Brand B',
        exampleTopics: [
            'Jasper vs Copy.ai vs Writesonic: Which AI Writer is Best?',
            'WordPress vs Webflow: Complete 2026 Comparison',
            'HubSpot vs Salesforce: Which CRM Wins?'
        ]
    },

    {
        id: 'ultimate-guide',
        name: 'Ultimate Guide',
        description: 'Comprehensive, authoritative resource covering everything about a topic',
        icon: BookOpen,
        structure: {
            introduction: 'Scope of the guide, what readers will master, how to use this guide',
            sections: [
                {
                    title: 'Fundamentals & Basics',
                    contentType: 'foundational',
                    guidelines: ['Core concepts', 'Terminology', 'Why it matters', 'Common myths debunked']
                },
                {
                    title: 'Getting Started',
                    contentType: 'beginner-friendly',
                    guidelines: ['First steps', 'Quick wins', 'Essential tools', 'Beginner mistakes to avoid']
                },
                {
                    title: 'Intermediate Strategies',
                    contentType: 'tactical',
                    guidelines: ['Advanced techniques', 'Optimization tips', 'Best practices', 'Case studies']
                },
                {
                    title: 'Advanced Tactics',
                    contentType: 'expert-level',
                    guidelines: ['Pro strategies', 'Scaling approaches', 'Automation', 'Edge cases']
                },
                {
                    title: 'Tools & Resources',
                    contentType: 'comprehensive-list',
                    guidelines: ['Recommended tools', 'Templates', 'Checklists', 'Further reading']
                }
            ],
            conclusion: 'Your action plan, next steps, how to stay updated'
        },
        tone: 'authoritative',
        idealLength: '3000-5000 words',
        bestFor: ['Pillar content', 'SEO cornerstone', 'Lead magnets', 'Comprehensive resources'],
        seoFocus: 'Ultimate guide + main keyword',
        exampleTopics: [
            'The Ultimate Guide to SEO in 2026',
            'Complete Guide to Email Marketing Automation',
            'Ultimate Guide to SaaS Growth Marketing'
        ]
    },

    {
        id: 'news-analysis',
        name: 'News/Trend Analysis',
        description: 'Break down current events, trends, or industry news with expert commentary',
        icon: Newspaper,
        structure: {
            introduction: 'What happened, why it matters, what this article will cover',
            sections: [
                {
                    title: 'The News/Trend',
                    contentType: 'factual-reporting',
                    guidelines: ['What happened', 'When and where', 'Key players involved', 'Timeline of events']
                },
                {
                    title: 'Context & Background',
                    contentType: 'historical',
                    guidelines: ['Why this happened', 'Previous similar events', 'Industry backdrop']
                },
                {
                    title: 'Analysis & Implications',
                    contentType: 'expert-commentary',
                    guidelines: ['What this means', 'Short-term impacts', 'Long-term consequences', 'Who wins/loses']
                },
                {
                    title: 'What You Should Do',
                    contentType: 'actionable-advice',
                    guidelines: ['How to adapt', 'Opportunities', 'Risks to avoid', 'Action steps']
                }
            ],
            conclusion: 'Future outlook, predictions, stay informed'
        },
        tone: 'professional',
        idealLength: '1000-1500 words',
        bestFor: ['Industry news', 'Trend spotting', 'Market analysis', 'Thought leadership'],
        seoFocus: 'Recent events + analysis',
        exampleTopics: [
            'Google Algorithm Update 2026: What Changed and How to Adapt',
            'OpenAI GPT-5 Release: Analysis and Business Implications',
            'The Rise of AI Agents: What It Means for Your Business'
        ]
    },

    {
        id: 'opinion-editorial',
        name: 'Opinion/Editorial',
        description: 'Share your unique perspective or controversial take on industry topics',
        icon: MessageSquare,
        structure: {
            introduction: 'Hook with bold statement, your thesis, why you\'re qualified to have this opinion',
            sections: [
                {
                    title: 'The Conventional Wisdom',
                    contentType: 'status-quo',
                    guidelines: ['What everyone believes', 'The accepted narrative', 'Popular opinion']
                },
                {
                    title: 'Why I Disagree',
                    contentType: 'argumentative',
                    guidelines: ['Your counterpoint', 'Evidence supporting your view', 'Flaws in conventional thinking']
                },
                {
                    title: 'My Alternative Perspective',
                    contentType: 'thesis-driven',
                    guidelines: ['Your unique take', 'Supporting arguments', 'Data and examples', 'Addressing counterarguments']
                },
                {
                    title: 'What This Means for You',
                    contentType: 'practical-application',
                    guidelines: ['How to apply this thinking', 'What to do differently', 'Expected outcomes']
                }
            ],
            conclusion: 'Restate your position, call for action or discussion'
        },
        tone: 'conversational',
        idealLength: '1200-1800 words',
        bestFor: ['Thought leadership', 'Personal brand', 'Discussion starters', 'Controversial topics'],
        seoFocus: 'Hot takes + trending topics',
        exampleTopics: [
            'Why Most Content Marketing Advice is Wrong',
            'Unpopular Opinion: You Don\'t Need More Traffic',
            'The Truth About AI Replacing Writers (It\'s Not What You Think)'
        ]
    },

    {
        id: 'beginner-guide',
        name: 'Beginner\'s Guide',
        description: 'Gentle introduction for complete newcomers with no assumed knowledge',
        icon: Lightbulb,
        structure: {
            introduction: 'Acknowledge beginner status, reassure reader, preview what they\'ll learn',
            sections: [
                {
                    title: 'What Is [Topic]? (Simple Explanation)',
                    contentType: 'foundational',
                    guidelines: [
                        'Explain like they\'re 5',
                        'Use simple analogies',
                        'Define all jargon',
                        'Visual diagrams if helpful'
                    ]
                },
                {
                    title: 'Why Should You Care?',
                    contentType: 'motivational',
                    guidelines: [
                        'Real-world benefits',
                        'Common use cases',
                        'Success stories',
                        'What you can achieve'
                    ]
                },
                {
                    title: 'Getting Started: Your First Steps',
                    contentType: 'actionable-simple',
                    guidelines: [
                        'Absolute basics only',
                        'Quick win in first 10 minutes',
                        'No overwhelming details',
                        'Encourage experimentation'
                    ]
                },
                {
                    title: 'Common Beginner Questions',
                    contentType: 'faq-detailed',
                    guidelines: [
                        'Address fears and concerns',
                        'Debunk intimidating myths',
                        'Provide reassurance',
                        'Point to next steps'
                    ]
                },
                {
                    title: 'Next Steps on Your Journey',
                    contentType: 'roadmap',
                    guidelines: [
                        'Learning path',
                        'Recommended resources',
                        'Community links',
                        'Milestones to aim for'
                    ]
                }
            ],
            conclusion: 'Encouragement, recap of key points, invitation to continue learning'
        },
        tone: 'casual',
        idealLength: '1000-1500 words',
        bestFor: ['Educational content', 'Onboarding', 'Skill introduction', 'Building confidence'],
        seoFocus: 'Beginner + what is + basics',
        exampleTopics: [
            'A Beginner\'s Guide to Machine Learning',
            'Cryptocurrency for Complete Beginners',
            'Getting Started with Content Marketing: A Beginner\'s Guide'
        ]
    },

    {
        id: 'myth-busting',
        name: 'Myth-Busting',
        description: 'Debunk common misconceptions and set the record straight',
        icon: XCircle,
        structure: {
            introduction: 'Why myths exist, why they\'re harmful, what you\'ll learn',
            sections: [
                {
                    title: 'The Most Common Myths',
                    contentType: 'myth-list',
                    guidelines: [
                        'State each myth clearly',
                        'Explain why people believe it',
                        'Show how widespread it is',
                        'Preview the truth'
                    ]
                },
                {
                    title: 'Myth #[X]: [Statement] - BUSTED',
                    contentType: 'debunking-structure',
                    guidelines: [
                        'The myth explained',
                        'Why it\'s wrong (with evidence)',
                        'The real truth',
                        'Scientific/expert sources',
                        'Real-world implications',
                        'What you should do instead'
                    ]
                },
                {
                    title: 'Why These Myths Persist',
                    contentType: 'analytical',
                    guidelines: [
                        'Historical context',
                        'Who benefits from the myth',
                        'Cognitive biases at play',
                        'Media portrayal'
                    ]
                },
                {
                    title: 'The Truth: What Science/Experts Say',
                    contentType: 'evidence-based',
                    guidelines: [
                        'Current research',
                        'Expert consensus',
                        'Data and statistics',
                        'Credible sources cited'
                    ]
                }
            ],
            conclusion: 'Summary of truths, how to spot future myths, share the knowledge'
        },
        tone: 'conversational',
        idealLength: '1500-2000 words',
        bestFor: ['Thought leadership', 'Educational', 'Controversial topics', 'Industry misconceptions'],
        seoFocus: 'Myth + debunked + truth about',
        exampleTopics: [
            '7 SEO Myths That Are Killing Your Rankings (Debunked)',
            'The Truth About AI: 10 Common Myths Busted',
            'Content Marketing Myths That Are Costing You Leads'
        ]
    },

    {
        id: 'checklist-guide',
        name: 'Checklist/Toolkit',
        description: 'Practical checklist with actionable items readers can implement immediately',
        icon: CheckSquare,
        structure: {
            introduction: 'What the checklist accomplishes, who it\'s for, how to use it',
            sections: [
                {
                    title: 'Before You Start: Prerequisites',
                    contentType: 'preparation',
                    guidelines: [
                        'Required tools/resources',
                        'Time investment needed',
                        'Skill level required',
                        'Expected outcomes'
                    ]
                },
                {
                    title: 'The Complete Checklist',
                    contentType: 'checkboxes',
                    guidelines: [
                        'Group items by category/phase',
                        'Each item is one clear action',
                        'Include why it matters',
                        'Estimate time per item',
                        'Mark priority (must-have vs nice-to-have)',
                        'Add sub-items if needed'
                    ]
                },
                {
                    title: 'Deep Dive: Critical Items Explained',
                    contentType: 'detailed-breakdown',
                    guidelines: [
                        'Expand on most important items',
                        'Provide examples',
                        'Common mistakes',
                        'Pro tips'
                    ]
                },
                {
                    title: 'Bonus: Templates & Tools',
                    contentType: 'resources',
                    guidelines: [
                        'Downloadable templates',
                        'Recommended tools',
                        'Automation options',
                        'Time-saving hacks'
                    ]
                }
            ],
            conclusion: 'Next actions, how to maintain/repeat, further resources'
        },
        tone: 'professional',
        idealLength: '1200-1800 words',
        bestFor: ['Process documentation', 'Onboarding', 'Quality assurance', 'Project management'],
        seoFocus: 'Checklist + complete + step-by-step',
        exampleTopics: [
            'The Ultimate SEO Audit Checklist (50+ Items)',
            'Website Launch Checklist: Nothing Gets Forgotten',
            'Content Marketing Strategy Checklist for 2026'
        ]
    },

    {
        id: 'interview-qa',
        name: 'Expert Interview/Q&A',
        description: 'Interview format with an industry expert sharing insights',
        icon: Users,
        structure: {
            introduction: 'Who you\'re interviewing, their credentials, why readers should care',
            sections: [
                {
                    title: 'Meet the Expert',
                    contentType: 'bio-introduction',
                    guidelines: [
                        'Background and expertise',
                        'Notable achievements',
                        'Current role/company',
                        'Why they\'re qualified to speak on this'
                    ]
                },
                {
                    title: 'The Interview',
                    contentType: 'qa-format',
                    guidelines: [
                        'Q: Clear, thoughtful questions',
                        'A: Expert\'s complete answers',
                        '5-10 questions total',
                        'Mix of tactical and strategic questions',
                        'Follow-up questions when needed',
                        'Pull quotes for emphasis'
                    ]
                },
                {
                    title: 'Key Takeaways',
                    contentType: 'bullet-summary',
                    guidelines: [
                        'Top 5-7 insights',
                        'Actionable advice',
                        'Surprising revelations',
                        'Quotable moments'
                    ]
                },
                {
                    title: 'How to Apply This',
                    contentType: 'practical-application',
                    guidelines: [
                        'Turn insights into action',
                        'Step-by-step implementation',
                        'Resources mentioned',
                        'Next steps'
                    ]
                }
            ],
            conclusion: 'Thank the expert, summarize value, where to follow them'
        },
        tone: 'conversational',
        idealLength: '1500-2500 words',
        bestFor: ['Thought leadership', 'Authority building', 'Expert insights', 'Industry perspectives'],
        seoFocus: 'Interview + expert name + insights',
        exampleTopics: [
            'Interview: SEO Expert on Google\'s 2026 Algorithm Changes',
            'Q&A with SaaS Founder Who Scaled to $10M ARR',
            'Expert Interview: The Future of AI in Marketing'
        ]
    },

    {
        id: 'behind-scenes',
        name: 'Behind-the-Scenes',
        description: 'Transparent look at your process, journey, or company operations',
        icon: Eye,
        structure: {
            introduction: 'What you\'re revealing, why transparency matters, what readers will learn',
            sections: [
                {
                    title: 'The Full Story',
                    contentType: 'narrative',
                    guidelines: [
                        'Chronological journey',
                        'Honest and vulnerable',
                        'Include struggles and failures',
                        'Show the unglamorous parts'
                    ]
                },
                {
                    title: 'Our Process: Step-by-Step',
                    contentType: 'detailed-walkthrough',
                    guidelines: [
                        'Exact workflow/system',
                        'Tools and tech used',
                        'Time breakdowns',
                        'Team responsibilities',
                        'Screenshots/photos',
                        'Budget breakdowns if relevant'
                    ]
                },
                {
                    title: 'What Worked (And What Didn\'t)',
                    contentType: 'honest-analysis',
                    guidelines: [
                        'Wins to celebrate',
                        'Failures and pivots',
                        'Lessons learned',
                        'Would we do it differently?',
                        'Metrics and results'
                    ]
                },
                {
                    title: 'What You Can Learn From This',
                    contentType: 'transferable-lessons',
                    guidelines: [
                        'Universal principles',
                        'Applicable tactics',
                        'Mistakes to avoid',
                        'Your action plan'
                    ]
                }
            ],
            conclusion: 'Reflection on the journey, future plans, invitation to connect'
        },
        tone: 'conversational',
        idealLength: '1500-2000 words',
        bestFor: ['Personal brand', 'Company culture', 'Process transparency', 'Building trust'],
        seoFocus: 'Behind the scenes + how we + our process',
        exampleTopics: [
            'Behind the Scenes: How We Built Our SaaS in 3 Months',
            'Our Complete Content Creation Process (Step-by-Step)',
            'How We Grew to 100K Subscribers: The Full Story'
        ]
    },

    {
        id: 'predictions-trends',
        name: 'Industry Predictions/Trends',
        description: 'Forward-looking analysis of where your industry is heading',
        icon: TrendingUp,
        structure: {
            introduction: 'Current state of industry, why predictions matter, methodology/research',
            sections: [
                {
                    title: 'The Current Landscape',
                    contentType: 'state-of-industry',
                    guidelines: [
                        'Where we are today',
                        'Recent major shifts',
                        'Key players',
                        'Current challenges'
                    ]
                },
                {
                    title: 'Trend #[X]: [Prediction Name]',
                    contentType: 'trend-analysis',
                    guidelines: [
                        'What\'s happening',
                        'Why it\'s emerging now',
                        'Supporting evidence/data',
                        'Timeline expectations',
                        'Impact on different stakeholders',
                        'Opportunities to capitalize',
                        'Risks to watch'
                    ]
                },
                {
                    title: 'What This Means for You',
                    contentType: 'strategic-implications',
                    guidelines: [
                        'How to prepare',
                        'Skills to develop',
                        'Investments to consider',
                        'Competitive advantages',
                        'Potential threats'
                    ]
                },
                {
                    title: 'Expert Opinions',
                    contentType: 'expert-quotes',
                    guidelines: [
                        'Industry leader perspectives',
                        'Analyst forecasts',
                        'Research findings',
                        'Contrarian views'
                    ]
                }
            ],
            conclusion: 'Timeline for action, staying ahead, final predictions'
        },
        tone: 'authoritative',
        idealLength: '2000-2500 words',
        bestFor: ['Thought leadership', 'Industry analysis', 'Strategic planning', 'Future-focused'],
        seoFocus: 'Trends + predictions + future of',
        exampleTopics: [
            '10 Marketing Trends That Will Dominate 2027',
            'The Future of SaaS: 7 Bold Predictions',
            'AI in 2026: Trends Every Business Must Know'
        ]
    },

    {
        id: 'product-launch',
        name: 'Product Launch/Announcement',
        description: 'Announce and explain a new product, feature, or service',
        icon: Rocket,
        structure: {
            introduction: 'The big announcement, why it matters, what problem it solves',
            sections: [
                {
                    title: 'The Problem We\'re Solving',
                    contentType: 'pain-point-focused',
                    guidelines: [
                        'Customer pain points',
                        'Current inadequate solutions',
                        'Market gap',
                        'Why now'
                    ]
                },
                {
                    title: 'Introducing [Product Name]',
                    contentType: 'product-reveal',
                    guidelines: [
                        'What it is',
                        'How it works',
                        'Core features',
                        'Unique value proposition',
                        'Demo or screenshots',
                        'Technical specs if relevant'
                    ]
                },
                {
                    title: 'Key Features & Benefits',
                    contentType: 'feature-benefit-pairs',
                    guidelines: [
                        'Feature: What it does',
                        'Benefit: Why it matters',
                        'Use case example',
                        'Competitive advantage',
                        '3-5 main features detailed'
                    ]
                },
                {
                    title: 'Who This Is For',
                    contentType: 'target-audience',
                    guidelines: [
                        'Ideal customer profiles',
                        'Use case scenarios',
                        'Industries/verticals',
                        'Company sizes',
                        'Success stories/testimonials'
                    ]
                },
                {
                    title: 'Pricing & Availability',
                    contentType: 'commercial-details',
                    guidelines: [
                        'Pricing tiers',
                        'What\'s included',
                        'Launch offers/discounts',
                        'When it\'s available',
                        'How to get started'
                    ]
                }
            ],
            conclusion: 'Clear call-to-action, early adopter benefits, support/contact info'
        },
        tone: 'professional',
        idealLength: '1200-1800 words',
        bestFor: ['Product marketing', 'Feature announcements', 'Company news', 'Launch campaigns'],
        seoFocus: 'Product name + launch + new',
        exampleTopics: [
            'Introducing MyNextBlog: AI-Powered Blog Automation',
            'We Just Launched AI Image Generation (Here\'s How It Works)',
            'Announcing Our New Enterprise Plan'
        ]
    },

    {
        id: 'year-in-review',
        name: 'Year in Review/Recap',
        description: 'Comprehensive look back at the past year with data, insights, and lessons',
        icon: Calendar,
        structure: {
            introduction: 'Year overview, major themes, what you\'ll cover',
            sections: [
                {
                    title: 'By the Numbers',
                    contentType: 'data-showcase',
                    guidelines: [
                        'Key metrics and KPIs',
                        'Year-over-year growth',
                        'Visual charts/graphs',
                        'Milestone moments',
                        'Records broken'
                    ]
                },
                {
                    title: 'Biggest Wins',
                    contentType: 'success-highlights',
                    guidelines: [
                        'Top 3-5 achievements',
                        'What made them successful',
                        'Impact on business/customers',
                        'Team members to celebrate',
                        'Lessons from success'
                    ]
                },
                {
                    title: 'Challenges We Faced',
                    contentType: 'honest-reflection',
                    guidelines: [
                        'What didn\'t go as planned',
                        'How we responded',
                        'What we learned',
                        'How it made us stronger',
                        'Appreciation for resilience'
                    ]
                },
                {
                    title: 'Key Learnings',
                    contentType: 'insights-list',
                    guidelines: [
                        'Unexpected discoveries',
                        'Validated assumptions',
                        'Pivots made',
                        'Customer feedback highlights',
                        'Industry shifts observed'
                    ]
                },
                {
                    title: 'Community Highlights',
                    contentType: 'people-focused',
                    guidelines: [
                        'Customer success stories',
                        'Team growth',
                        'Partnerships formed',
                        'Community milestones',
                        'Thank yous and shoutouts'
                    ]
                },
                {
                    title: 'Looking Ahead to [Next Year]',
                    contentType: 'forward-looking',
                    guidelines: [
                        'Goals and priorities',
                        'Upcoming launches',
                        'Strategic focus',
                        'What to expect',
                        'How community can get involved'
                    ]
                }
            ],
            conclusion: 'Gratitude, optimism for future, invitation to join the journey'
        },
        tone: 'conversational',
        idealLength: '2000-2500 words',
        bestFor: ['Annual recaps', 'Company updates', 'Community building', 'Transparency'],
        seoFocus: 'Year in review + annual report + recap',
        exampleTopics: [
            'Our 2026 Year in Review: Growth, Challenges, and Wins',
            '2026 Wrapped: A Year of AI Innovation',
            'Looking Back at 2026: What We Built and What We Learned'
        ]
    },

    {
        id: 'curated-resources',
        name: 'Curated Resource List',
        description: 'Hand-picked collection of the best tools, articles, or resources',
        icon: Award,
        structure: {
            introduction: 'Why this list matters, curation criteria, how to use it',
            sections: [
                {
                    title: 'Selection Criteria',
                    contentType: 'methodology',
                    guidelines: [
                        'What makes the cut',
                        'Testing/evaluation process',
                        'Why readers can trust this list',
                        'Categories covered'
                    ]
                },
                {
                    title: 'Category #1: [Type of Resource]',
                    contentType: 'grouped-recommendations',
                    guidelines: [
                        'Brief category introduction',
                        'Why this category matters',
                        '3-5 resources listed',
                        'Each with: Name, Description, Key features, Pricing, Who it\'s for, Link',
                        'Our top pick highlighted'
                    ]
                },
                {
                    title: 'How to Choose the Right One',
                    contentType: 'decision-framework',
                    guidelines: [
                        'Questions to ask yourself',
                        'Different scenarios',
                        'Budget considerations',
                        'Skill level matching'
                    ]
                },
                {
                    title: 'Honorable Mentions',
                    contentType: 'brief-list',
                    guidelines: [
                        'Good but didn\'t make main list',
                        'Niche use cases',
                        'Upcoming tools to watch'
                    ]
                },
                {
                    title: 'How to Get the Most Value',
                    contentType: 'usage-tips',
                    guidelines: [
                        'Best practices',
                        'Common mistakes',
                        'Integration tips',
                        'Learning resources'
                    ]
                }
            ],
            conclusion: 'Final recommendations, how to stay updated, contribution invite'
        },
        tone: 'professional',
        idealLength: '1800-2500 words',
        bestFor: ['Resource roundups', 'Tool comparisons', 'Reading lists', 'Evergreen content'],
        seoFocus: 'Best + resources + tools + list',
        exampleTopics: [
            'The Ultimate List of AI Writing Tools (50+ Resources)',
            'Best Marketing Resources for SaaS Founders in 2026',
            'Curated List: Top 30 SEO Tools We Actually Use'
        ]
    }
]

export function getTemplateById(id: string): BlogTemplate | undefined {
    return BLOG_TEMPLATES.find(t => t.id === id)
}

export function getTemplatePrompt(template: BlogTemplate, topic: string): string {
    return `Write a ${template.name.toLowerCase()} blog post about: "${topic}"

Template Structure:
${template.structure.introduction}

Main Sections:
${template.structure.sections.map((section, i) => `
${i + 1}. ${section.title} (${section.contentType}):
${section.guidelines.map(g => `   - ${g}`).join('\n')}
`).join('\n')}

Conclusion:
${template.structure.conclusion}

Writing Guidelines:
- Tone: ${template.tone}
- Target length: ${template.idealLength}
- SEO focus: ${template.seoFocus}
- Format in markdown with proper heading hierarchy (## for H2, ### for H3)
- Make it engaging, actionable, and comprehensive
- Include specific examples and data where relevant
- Use short paragraphs (2-3 sentences) for readability

Write the complete blog post following this template structure.`
}
