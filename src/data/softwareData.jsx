import { SiReact,
    SiNextdotjs,
    SiTailwindcss,
    SiPayloadcms,
    SiPostgresql,
    SiRailway,
    SiResend,
    SiSupabase,
    SiPwa,
    SiGithubcopilot,
    SiHtml5,
    SiBootstrap,
    SiJavascript,
    SiGodaddy,
    SiFirebase,
    SiMui,
    SiMongodb,
    SiExpress,
    SiNodedotjs
 } from "react-icons/si";

export const komoSoftware = [
    {
        "imgOne": 'orbstudios_homepage.webm',
        "imgTwo": 'orbstudios_booking.webm',
        "imgThree": 'orbstudios_payloaddashboard.webm',
        "title": "Orb Studios Website",
        "tech": [
            {
            'text': 'React JS',
            'icon': <SiReact />
            },
            {
            'text': 'Next JS',
            'icon': <SiNextdotjs />
            },
            {
            'text': 'TailWind CSS',
            'icon': <SiTailwindcss />
            },
            {
            'text': 'Payload CMS',
            'icon': <SiPayloadcms />
            },
            {
            'text': 'PostgreSQL',
            'icon': <SiPostgresql />
            },
            {
            'text': 'Railway',
            'icon': <SiRailway />
            },
            {
            'text': 'Resend Email Service',
            'icon': <SiResend />
            },
        ],
        "link": "www.orbstudios.ca",
        "blurb": `
            A one stop shop for recording and rehearsal studios with built in booking system with Google Calendar Integration, and Email and PDF Invoice Generation.

            Built with a fully loaded Payload CMS backend so users can keep track of clients, wait lists, revenue and tax amounts, and generate custom invoices.

            Fully deployed with Railway S3 Storage for art and image assets, Google and Meta Analytics plugins installed, and Cloudflare DNS Protection and Reporting.
        `,
        "visitors": 7000
    },
    {
        "imgOne": 'eggfarm1.webm',
        "imgTwo": 'eggfarm2.webm',
        "imgThree": 'eggfarm3.webm',
        "title": 'Egg Farmers of Canada Mobile App',
        "tech": [
            { text: 'React JS', icon: <SiReact /> },
            { text: 'Progressive Web App', icon: <SiPwa /> },
            { text: 'Tailwind CSS', icon: <SiTailwindcss /> },
            { text: 'Supabase Edge Functions', icon: <SiSupabase /> },
            { text: 'PostgreSQL', icon: <SiPostgresql /> },
            { text: 'Railway', icon: <SiRailway /> },
        ],
        "link": 'egg-farm-app-production.up.railway.app/',
        "blurb": `
            Our application is the tool that egg farmers need, and that the SCSC program is missing.

            Our application is built with low-level connectivity in mind, offering peace of mind again to both farmers and auditors.  Farmers can go about their everyday record keeping with no cell phone signal, and ensure that their records will be saved locally and then to our database when their connectivity is restored.  Auditors can ensure that records cannot be manipulated to bypass regulation, and are accessible “for all time”.

        `,
        "vistors": 100

    }
]

export const freelanceSoftware = [
    {
        'img': 'musictravelerad.jpeg',
        'title': 'Music Traveler',
        'text': 'Search and book rehearsal rooms, recording studios, concert halls, filming locations, performing spaces, music venues and creative spaces worldwide.',
        'link': 'www.musictraveler.com',
        'tech': [
            {
                'text': 'Next JS',
                'icon': <SiNextdotjs/>,
            },
            {
                'text': 'Github Copilot',
                'icon': <SiGithubcopilot />,
            },
            {
                'text': 'Payload CMS',
                'icon': <SiPayloadcms />,
            },
        ]
    },
    {
        'img': 'mathmasteryblueprint.png',
        'title': 'Math Mastery Blueprint',
        'text': 'The Math Mastery Blueprint was designed to help students who may struggle with anxiety about maths in school, specifically Ontario students grades K-12',
        'link': 'www.mathmasteryblueprint.ca',
        'tech': [
            {
                'text': 'HTML',
                'icon': <SiHtml5 />,
            },
            {
                'text': 'Bootstrap CSS',
                'icon': <SiBootstrap />,
            },
            {
                'text': 'JavaScript',
                'icon': <SiJavascript />,
            },
            {
                'text': 'GoDaddy',
                'icon': <SiGodaddy />,
            },
        ]
    },
    {
        'img': 'sideshow4u.png',
        'title': 'Sideshow4U',
        'text': 'A portal for touring bands and artists to find backline rental and cheaper hotel accomodations while travelling through the US, UK, and Canada.',
        'link': 'www.sideshow4u.com',
        'tech': [
            {
                'text': 'React JS',
                'icon': <SiReact/>,
            },
            {
                'text': 'Firebase',
                'icon': <SiFirebase />,
            },
            {
                'text': 'MUI Elements',
                'icon': <SiMui />,
            }
        ]
    },
    {
        'img': 'insurasee.jpeg',
        'title': 'Insurasee',
        'text': 'Written by the company:  See the same risk data that home insurers use to deny, cancel, or change your premiums. With climate change making it harder to insure your home, be prepared with Insurasee.',
        // 'link': '',
        'tech': [
            {
                'text': 'React JS',
                'icon': <SiReact />,
            },
            {
                'text': 'MongoDB',
                'icon': <SiMongodb />,
            },
            {
                'text': 'Express',
                'icon': <SiExpress />,
            },{
                'text': 'Node.js',
                'icon': <SiNodedotjs />,
            },
        ]
    },
]