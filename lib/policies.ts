/**
 * Privacy, Terms and AI policies, copied from planprompt.ai.
 * The live "Last updated" line showed the visitor's current date, so it is left out.
 */
/** Text, or an element written as [tag, ...children]. */
export type PolicyNode = string | PolicyNode[];

export type PolicySlug = "privacy-policy" | "terms" | "ai-policy";

export const POLICIES: Record<PolicySlug, { title: string; body: PolicyNode[] }> = {
  "privacy-policy": {
    "title": "Privacy Policy",
    "body": [
      [
        "section",
        [
          "h2",
          "1. Data Controller & Compliance"
        ],
        [
          "p",
          "Plan Prompt (\"we,\" \"our,\" or \"us\") acts as the data controller for personal information processed through our investment planning platform. We adhere to the seven core GDPR principles: lawfulness, fairness and transparency, purpose limitation, data minimisation, accuracy, storage limitation, integrity and confidentiality, and accountability."
        ],
        [
          "p",
          "We comply with EU GDPR, UK Data Protection Act 2018, and the Digital Personal Data Protection Act, 2023 (India). We are committed to ensuring the security of any personal information through secure data storage technologies and precise data access management procedures."
        ]
      ],
      [
        "section",
        [
          "h2",
          "2. Information We Process"
        ],
        [
          "div",
          [
            "h3",
            "Account & Profile Data:"
          ],
          [
            "ul",
            [
              "li",
              "User authentication details and account preferences"
            ],
            [
              "li",
              "Investment goals and financial planning information"
            ],
            [
              "li",
              "Communication preferences and support interactions"
            ]
          ],
          [
            "h3",
            "Technical & Usage Data:"
          ],
          [
            "ul",
            [
              "li",
              "Session cookies (temporary) and tracking cookies for anonymous behavior analysis"
            ],
            [
              "li",
              "Device information, browser type, and IP addresses"
            ],
            [
              "li",
              "Platform usage analytics to improve service delivery"
            ]
          ],
          [
            "h3",
            "Financial Data:"
          ],
          [
            "ul",
            [
              "li",
              "Investment preferences and risk assessment responses"
            ],
            [
              "li",
              "Aggregated portfolio data (pseudonymized upon request)"
            ],
            [
              "li",
              "Transaction records related to platform services"
            ]
          ]
        ]
      ],
      [
        "section",
        [
          "h2",
          "3. Legal Basis & Data Security"
        ],
        [
          "p",
          [
            "strong",
            "Processing Basis:"
          ],
          " We process data based on contract performance, legitimate interests for security and service improvement, consent for marketing communications, and legal obligations for compliance."
        ],
        [
          "p",
          [
            "strong",
            "Security Measures:"
          ],
          " Data is encrypted using AES-256 encryption both in transit and at rest. Access is controlled through secure identity management systems, with regular key rotation and password cycling. All personnel are bound by confidentiality obligations."
        ],
        [
          "p",
          [
            "strong",
            "Data Retention:"
          ],
          " We retain personal data for up to 7 years post-service conclusion for regulatory compliance purposes, with immediate breach notification procedures in place."
        ]
      ],
      [
        "section",
        [
          "h2",
          "4. Your Individual Rights"
        ],
        [
          "p",
          "Under GDPR and applicable data protection laws, you have comprehensive rights including:"
        ],
        [
          "ul",
          [
            "li",
            [
              "strong",
              "Right to be informed"
            ],
            " about how your data is processed"
          ],
          [
            "li",
            [
              "strong",
              "Right of access"
            ],
            " to your personal information"
          ],
          [
            "li",
            [
              "strong",
              "Right to rectification"
            ],
            " of inaccurate data"
          ],
          [
            "li",
            [
              "strong",
              "Right to erasure"
            ],
            " (subject to legal retention requirements)"
          ],
          [
            "li",
            [
              "strong",
              "Right to restrict processing"
            ],
            " in certain circumstances"
          ],
          [
            "li",
            [
              "strong",
              "Right to data portability"
            ],
            " in structured formats"
          ],
          [
            "li",
            [
              "strong",
              "Right to object"
            ],
            " to processing based on legitimate interests"
          ],
          [
            "li",
            [
              "strong",
              "Rights against automated decision-making"
            ],
            " and profiling"
          ]
        ]
      ],
      [
        "section",
        [
          "h2",
          "5. Third-Party Services & Data Sharing"
        ],
        [
          "p",
          "We use consent-based email marketing with clear unsubscribe mechanisms. Third-party analytics services process only anonymized, aggregated data for service improvement. We do not transfer data outside the EEA without explicit consent and appropriate safeguards."
        ],
        [
          "p",
          "All data can be pseudonymized upon request, and we proactively encourage data minimization practices."
        ]
      ],
      [
        "section",
        [
          "h2",
          "6. Contact & Data Protection"
        ],
        [
          "p",
          [
            "strong",
            "Data Protection Contact:"
          ],
          " ",
          "contact@planprompt.ai"
        ],
        [
          "p",
          [
            "strong",
            "EU Representative:"
          ],
          " ",
          "contact@planprompt.ai"
        ],
        [
          "p",
          "You may lodge complaints with your local data protection authority. We maintain transparent processes for all data protection inquiries and ensure immediate breach notification procedures."
        ]
      ]
    ]
  },
  "terms": {
    "title": "Terms & Conditions",
    "body": [
      [
        "section",
        [
          "h2",
          "1. Service Agreement"
        ],
        [
          "p",
          "By accessing Plan Prompt (\"the Service,\" \"we,\" \"our,\" or \"us\"), you enter into a service agreement governed by these terms. We provide investment planning and portfolio optimization services with reasonable skill and care, guaranteeing that our application will perform substantially in accordance with its specification."
        ],
        [
          "p",
          "These terms are subject to annual renewal and may be modified through formal change request processes with appropriate notice periods."
        ]
      ],
      [
        "section",
        [
          "h2",
          "2. Professional Service Standards"
        ],
        [
          "p",
          [
            "strong",
            "Service Delivery:"
          ],
          " We provide professional investment planning tools and portfolio analysis services. Users must exercise professional judgment when utilizing our services and recommendations."
        ],
        [
          "p",
          [
            "strong",
            "Service Modifications:"
          ],
          " We maintain the right to update and improve our services through structured change management processes, ensuring continuity of service delivery."
        ],
        [
          "p",
          [
            "strong",
            "User Access:"
          ],
          " We provide professional user access with administrative support for account management and service utilization."
        ]
      ],
      [
        "section",
        [
          "h2",
          "3. User Obligations & Professional Conduct"
        ],
        [
          "p",
          "Users agree to:"
        ],
        [
          "ul",
          [
            "li",
            "Provide accurate financial and investment information for optimal service delivery"
          ],
          [
            "li",
            "Exercise professional judgment in interpreting and acting upon service outputs"
          ],
          [
            "li",
            "Maintain the confidentiality of account credentials and access information"
          ],
          [
            "li",
            "Comply with applicable financial regulations and investment guidelines"
          ],
          [
            "li",
            "Use services for legitimate investment planning purposes only"
          ]
        ],
        [
          "p",
          "Users are responsible for ensuring compliance with their local regulatory requirements and investment mandates."
        ]
      ],
      [
        "section",
        [
          "h2",
          "4. Intellectual Property & Confidentiality"
        ],
        [
          "p",
          [
            "strong",
            "Service IP:"
          ],
          " We retain ownership of all intellectual property related to our investment planning algorithms, methodologies, and service technologies. Users receive a non-exclusive license for service utilization during the agreement term."
        ],
        [
          "p",
          [
            "strong",
            "Data Usage:"
          ],
          " We may use aggregated, anonymized data for service improvement purposes while maintaining strict confidentiality provisions for individual user information."
        ],
        [
          "p",
          [
            "strong",
            "Reverse Engineering:"
          ],
          " Users are prohibited from attempting to reverse engineer, decompile, or extract proprietary methodologies from our services."
        ]
      ],
      [
        "section",
        [
          "h2",
          "5. Liability Limitations & Risk Management"
        ],
        [
          "p",
          [
            "strong",
            "Service Limitations:"
          ],
          " Our total liability is limited to service fees paid during the preceding 12-month period, with exclusions for indirect or consequential losses."
        ],
        [
          "p",
          [
            "strong",
            "Investment Risk:"
          ],
          " Users acknowledge that investment planning involves inherent risks. We provide analytical tools and recommendations but do not guarantee investment outcomes or returns."
        ],
        [
          "p",
          [
            "strong",
            "Professional Responsibility:"
          ],
          " Users must exercise independent professional judgment and conduct their own due diligence before making investment decisions based on our services."
        ]
      ],
      [
        "section",
        [
          "h2",
          "6. Service Termination & Data Handling"
        ],
        [
          "p",
          "Either party may terminate this agreement with one month's written notice. Upon termination, we provide orderly transition support and data handling procedures in accordance with our data protection obligations."
        ],
        [
          "p",
          "Data retention follows our privacy policy requirements, with secure deletion or return of user data as appropriate upon service conclusion."
        ]
      ],
      [
        "section",
        [
          "h2",
          "7. Regulatory Compliance & Governing Law"
        ],
        [
          "p",
          [
            "strong",
            "Financial Regulations:"
          ],
          " Services comply with applicable investment advisory regulations, including Consumer Duty requirements and MiFID provisions where relevant."
        ],
        [
          "p",
          [
            "strong",
            "Governing Law:"
          ],
          " These terms are governed by the laws of the jurisdiction in which services are primarily delivered, with disputes resolved through professional arbitration procedures."
        ]
      ],
      [
        "section",
        [
          "h2",
          "8. Contact & Support"
        ],
        [
          "p",
          "For service terms inquiries, professional support, or formal change requests, contact us at ",
          "contact@planprompt.ai",
          ". We maintain professional support channels for all service-related matters."
        ]
      ]
    ]
  },
  "ai-policy": {
    "title": "AI Policy",
    "body": [
      [
        "section",
        [
          "h2",
          "1. AI-Enhanced Investment Services"
        ],
        [
          "p",
          "Plan Prompt utilizes artificial intelligence and machine learning technologies to deliver sophisticated investment planning and portfolio optimization services. Our AI systems are designed with professional-grade reliability and transparency, operating under strict regulatory compliance frameworks including the EU AI Act, GDPR Article 22, and emerging Indian AI governance standards."
        ],
        [
          "p",
          "All AI implementations follow our commitment to professional service delivery with reasonable skill and care, ensuring substantial performance in accordance with service specifications."
        ]
      ],
      [
        "section",
        [
          "h2",
          "2. Professional AI Applications"
        ],
        [
          "p",
          "Our AI systems support core investment services through:"
        ],
        [
          "ul",
          [
            "li",
            [
              "strong",
              "Portfolio Analytics:"
            ],
            " Advanced risk assessment and asset allocation optimization algorithms"
          ],
          [
            "li",
            [
              "strong",
              "Investment Research:"
            ],
            " Automated analysis of market data, financial indicators, and investment opportunities"
          ],
          [
            "li",
            [
              "strong",
              "Risk Management:"
            ],
            " Real-time monitoring of portfolio risk metrics and compliance parameters"
          ],
          [
            "li",
            [
              "strong",
              "Performance Attribution:"
            ],
            " AI-driven analysis of investment performance and factor contributions"
          ],
          [
            "li",
            [
              "strong",
              "Client Profiling:"
            ],
            " Sophisticated investor profiling and suitability assessment tools"
          ],
          [
            "li",
            [
              "strong",
              "Regulatory Reporting:"
            ],
            " Automated compliance monitoring and regulatory report generation"
          ]
        ]
      ],
      [
        "section",
        [
          "h2",
          "3. Data Processing & Model Training"
        ],
        [
          "p",
          [
            "strong",
            "Training Methodology:"
          ],
          " AI models are trained exclusively on anonymized, aggregated financial data with strict data minimization principles. No personal financial information is used in model training without explicit professional consent and appropriate safeguards."
        ],
        [
          "p",
          [
            "strong",
            "Data Security:"
          ],
          " All AI training data is encrypted using AES-256 encryption with secure access controls and regular key rotation procedures. Training datasets undergo comprehensive anonymization processes to prevent individual identification."
        ],
        [
          "p",
          [
            "strong",
            "Professional Standards:"
          ],
          " Model development follows institutional-grade standards with rigorous backtesting, validation, and performance monitoring protocols."
        ]
      ],
      [
        "section",
        [
          "h2",
          "4. Automated Decision-Making & Human Oversight"
        ],
        [
          "p",
          [
            "strong",
            "Professional Review:"
          ],
          " All high-impact AI decisions affecting investment recommendations undergo mandatory human professional review. Users retain the right to request human intervention for any automated decision."
        ],
        [
          "p",
          [
            "strong",
            "Transparency Standards:"
          ],
          " We provide clear explanations of AI decision-making processes, including factor contributions, confidence levels, and uncertainty ranges for investment recommendations."
        ],
        [
          "p",
          [
            "strong",
            "Audit Trail:"
          ],
          " Comprehensive logging of all AI decisions with professional audit capabilities and regulatory compliance tracking."
        ]
      ],
      [
        "section",
        [
          "h2",
          "5. Professional User Rights"
        ],
        [
          "p",
          "Investment professionals and users have comprehensive rights regarding AI processing:"
        ],
        [
          "ul",
          [
            "li",
            [
              "strong",
              "Transparency Rights:"
            ],
            " Full disclosure of AI involvement in investment recommendations and portfolio analysis"
          ],
          [
            "li",
            [
              "strong",
              "Professional Override:"
            ],
            " Ability to request human professional review of any AI-generated recommendation"
          ],
          [
            "li",
            [
              "strong",
              "Explanation Rights:"
            ],
            " Detailed explanations of AI decision logic, including methodology and confidence levels"
          ],
          [
            "li",
            [
              "strong",
              "Objection Rights:"
            ],
            " Formal procedures to contest or appeal AI-driven investment recommendations"
          ],
          [
            "li",
            [
              "strong",
              "Data Rights:"
            ],
            " Control over personal data used in AI processing, including rectification and erasure rights"
          ]
        ]
      ],
      [
        "section",
        [
          "h2",
          "6. Regulatory Compliance & Risk Classification"
        ],
        [
          "p",
          [
            "strong",
            "EU AI Act Compliance:"
          ],
          " Our investment AI systems are classified as high-risk applications with appropriate safeguards, professional oversight, and regulatory notification procedures."
        ],
        [
          "p",
          [
            "strong",
            "Financial Regulations:"
          ],
          " AI systems comply with investment advisory regulations, including Consumer Duty, MiFID requirements, and professional conduct standards."
        ],
        [
          "p",
          [
            "strong",
            "Continuous Compliance:"
          ],
          " Regular regulatory reviews and compliance assessments ensure ongoing adherence to evolving AI governance frameworks."
        ]
      ],
      [
        "section",
        [
          "h2",
          "7. Professional Support & AI Governance"
        ],
        [
          "p",
          [
            "strong",
            "AI Governance Team:"
          ],
          " ",
          "contact@planprompt.ai"
        ],
        [
          "p",
          [
            "strong",
            "Professional Support:"
          ],
          " ",
          "contact@planprompt.ai"
        ],
        [
          "p",
          "Our professional support team maintains specialized expertise in AI governance for investment services. We provide comprehensive support for all AI-related inquiries, concerns, and formal complaints through established professional channels."
        ]
      ]
    ]
  }
};
