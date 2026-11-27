import dataext1 from "../assets/images/portfolio/dataextraction1.png";
import dataext2 from "../assets/images/portfolio/dataextraction2.png";
import dataext3 from "../assets/images/portfolio/dataextraction3.png";
import dataext4 from "../assets/images/portfolio/dataextraction4.png";
import leadgen1 from "../assets/images/portfolio/leadgeneration1.png";
import leadgen2 from "../assets/images/portfolio/leadgeneration2.png";
import leadgen3 from "../assets/images/portfolio/leadgeneration3.png";
import webdev1 from "../assets/images/portfolio/webdev1.png";

export const LINK_ICON_STYLE = { fontSize: "14px", color: "cyan" };

// Each project: title, optional url, and 3 paragraphs (problem, solution, result)
export const OUR_WORK_SECTIONS = [
    {
        id: "webdevelopment",
        imagesFirst: false,
        images: [{ src: webdev1, alt: "Web Development project 1" }], // add { src, alt } entries here once you have screenshots
        projects: [
            {
                title: "Freelance Marketplace Platform (MERN)",
                url: "https://freelancing-marketplace-mern.vercel.app/", // add live/GitHub link when ready
                problem:
                    "I wanted to build a full-stack freelance marketplace where clients can post projects and freelancers can find work, with proper control for admins. 🌐 Handling users, projects and moderation in one system needed a solid backend.",
                solution:
                    "✅ I built it on the MERN stack with a backend-first approach: well-structured APIs, database-backed project and user management, and a dedicated admin panel with moderation tools to keep the platform clean and manageable.",
                result:
                    "The result is a scalable platform with clear separation between client, freelancer and admin workflows, ready to grow with new features. 🚀",
            },
        ],
    },
    {
        id: "dataextraction",
        imagesFirst: false,
        images: [
            { src: dataext1, alt: "Data extraction project 1" },
            { src: dataext2, alt: "Data extraction project 2" },
            { src: dataext3, alt: "Data extraction project 3" },
            { src: dataext4, alt: "Data extraction project 4" },
        ],
        projects: [
            {
                title: "16000+ Emails on a multipage webpage",
                url: "https://docs.google.com/spreadsheets/d/1HSoyzFgO3fB2RwdFModCtURMjQj8F3L8CTxnAlQuwwc/edit#gid=0",
                problem:
                    "A client came to me with a website that had a Cloudflare barrier, making it tough to scrape. They needed over 16,000 emails, but previous attempts had failed due to the protection layer.",
                solution:
                    "✅ I proposed using Python Selenium along with cookies to bypass Cloudflare, allowing me to gather the necessary data efficiently. Within just 24 hours, I delivered a well-organized Excel sheet, complete with all the required data and no errors.",
                result:
                    "🎉 The client was thrilled with the fast turnaround and precision, praising how I handled the complexities and provided a seamless solution.",
            },
            {
                title: "13k+ Contacts from Sales Navigator",
                url: "https://docs.google.com/spreadsheets/d/1ClHnf3Or6RItu_29-11MYylPWQfs58uBTOZyG7iYI_w/edit?gid=410856148#gid=410856148",
                problem:
                    "A client needed to scrape over 13k contacts using Sales Navigator with specific criteria such as targeted locations, industries, and job titles. 💼 They were looking for precision and speed, as the data was essential for their business outreach. 📈",
                solution:
                    "✅ Using Python and paid extraction tools, I created a targeted search on Sales Navigator and completed the entire data extraction within a day. Each contact matched the client's specified criteria, ensuring high-quality results.",
                result:
                    "The client was so impressed by the speed and accuracy that they left a glowing 5-star review with an appreciative note, highlighting how my solution exceeded their expectations. ⭐",
            },
            {
                title: "Products Scraping Ecommerce Platforms",
                url: "https://docs.google.com/spreadsheets/d/1CGJT-pNnxbU-WDuanWsMhq2vqCLX_MigHi75jJXZ-vY/edit?gid=148781015#gid=148781015",
                problem:
                    "A client asked me to scrape product data from an e-commerce platform, which included some tricky elements like dynamically loading sizes for each product. 🛍️",
                solution:
                    "✅ I tackled the challenge using Python automation and successfully extracted all product details, including sizes. The client was thrilled with the accuracy and asked me to scrape data from four more e-commerce sources. I delivered all five projects within the agreed timeline.",
                result:
                    "The client was overjoyed with the consistency and speed of my work, emphasizing how smoothly the entire process went from start to finish. 🎯",
            },
            {
                title: "Yelp Data Extraction",
                url: "https://docs.google.com/spreadsheets/d/1cZpKh_XjoGbjgK13ZVej1-tcmcRy5p92Uv9Ffd1_dhc/edit?gid=1265216553#gid=1265216553",
                problem:
                    "The client needed data scraped from Yelp, targeting a specific keyword and location with a goal of obtaining 3k results. However, Yelp's data protection and rate limits required careful handling. 🔍",
                solution:
                    "✅ I used a combination of proxies and Python scripts to bypass these limitations and scrape 3.3k results. I also took the extra step to remove duplicates, providing clean and ready-to-use data.",
                result:
                    "The client was so pleased with the flawless execution that they not only praised my work but also added a $70 bonus for going above and beyond. 💰",
            },
        ],
    },
    {
        id: "leadgeneration",
        imagesFirst: true,
        images: [
            { src: leadgen1, alt: "Lead generation project 1" },
            { src: leadgen2, alt: "Lead generation project 2" },
            { src: leadgen3, alt: "Lead generation project 3" },
        ],
        projects: [
            {
                title: "3600+ Contact Emails of USA Chamber of Commerce",
                url: "https://docs.google.com/spreadsheets/d/1DOQnTjnpprYwvv9jgeNzDrJPREa-2PZoOuHBl4wFae0/edit#gid=947815046",
                problem:
                    "Client Ken reached out, needing to extract contacts from all city chambers of commerce across the USA, specifically targeting decision-makers. 🏛️ He wanted the information compiled into a well-structured spreadsheet with verified emails.",
                solution:
                    "✅ I first scraped the USA Chamber of Commerce site to gather all city chambers. Then, using Apollo, I extracted and verified the contact details of key decision-makers. The entire task was completed efficiently, and I delivered a highly organized spreadsheet, exceeding the client's expectations.",
                result:
                    "The result? Ken was thrilled with the accuracy and the speed of delivery. 📊",
            },
            {
                title: "Manufacturing Business in USA",
                url: "https://docs.google.com/spreadsheets/d/18FZxiGrbC9hW1mjjCkV9XoHVo5jNDqzo63ptYyCHkNU/edit?gid=0#gid=0",
                problem:
                    "A client needed information on various manufacturing companies in the USA, including industries like chemical manufacturing and construction instruments. 🏗️ She required not just company names but also key contact details for decision-makers.",
                solution:
                    "✅ I used a combination of internet research, Apollo, and LinkedIn to track down the required companies and their active contact people. Every piece of data was verified and presented neatly in a comprehensive report.",
                result:
                    "The client was impressed with the thorough research and precision of my work, appreciating the clear and organized output. 💡",
            },
            {
                title: "900 Contacts from Beach Resorts & Event Rental Companies in USA",
                url: "https://docs.google.com/spreadsheets/d/1w2uPv5jXdYzATUSULYBPX_7UEvqt3N4GTDwO3s8uikI/edit?gid=1920464430#gid=1920464430",
                problem:
                    "For this hourly project, the client asked for detailed research on beach resorts and event rental companies in the USA. 🏖️ Using Google Maps and internet research, I gathered data on these small businesses and identified key contact persons for each one.",
                solution:
                    "✅ Over the span of 50 hours, I delivered more than 900 high-quality records, meeting and exceeding the client's expectations.",
                result:
                    "The client was incredibly pleased with the level of detail and accuracy provided, rewarding me with a 5-star rating. ⭐",
            },
        ],
    },
];