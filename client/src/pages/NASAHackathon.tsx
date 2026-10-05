import { ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import "./NASAHackathon.css";

const registrationUrl = "https://www.spaceappschallenge.org/2026/local-events/kansas-city/";

const schedule = [
    {
        day: "01",
        date: "Saturday, November 14",
        title: "Kickoff and build",
        events: [
            { time: "9:00 AM", description: "Check-in and networking" },
            { time: "Morning", description: "Opening remarks, challenge introduction, and team formation" },
            { time: "Afternoon", description: "Project development with mentor and technical support" },
        ],
    },
    {
        day: "02",
        date: "Sunday, November 15",
        title: "Submit and celebrate",
        events: [
            { time: "9:00 AM", description: "Day two begins" },
            { time: "Morning", description: "Final project development" },
            { time: "Afternoon", description: "Submissions, judging, and closing remarks" },
        ],
    },
];

const NASAHackathon = () => (
    <div className="space-apps-page">
        <section className="space-apps-hero" aria-labelledby="space-apps-title">
            <div className="space-apps-hero-pattern" aria-hidden="true" />
            <div className="space-apps-shell space-apps-hero-grid">
                <div className="space-apps-hero-copy">
                    <p className="space-apps-eyebrow">Kansas City local event · 2026</p>
                    <h1 id="space-apps-title">NASA Space Apps Challenge</h1>
                    <p className="space-apps-intro">
                        Join us at KUMC for two days of teamwork, ideas, and projects inspired by NASA&apos;s open data and real-world challenges.
                    </p>
                    <div className="space-apps-hero-details">
                        <span><CalendarDays size={20} aria-hidden="true" /> November 14–15, 2026</span>
                        <span><MapPin size={20} aria-hidden="true" /> KUMC · Kansas City</span>
                    </div>
                    <a className="space-apps-button" href={registrationUrl} target="_blank" rel="noopener noreferrer">
                        Register for Kansas City <ArrowUpRight size={20} aria-hidden="true" />
                    </a>
                </div>
                <div className="space-apps-logo-frame">
                    <img
                        src="/nasaspaceappslogo.png"
                        alt="NASA Space Apps Kansas City"
                        width={1080}
                        height={1080}
                        fetchPriority="high"
                    />
                </div>
            </div>
        </section>

        <section className="space-apps-schedule" aria-labelledby="space-apps-schedule-title">
            <div className="space-apps-shell">
                <div className="space-apps-section-heading">
                    <p className="space-apps-eyebrow">November 14–15</p>
                    <h2 id="space-apps-schedule-title">The weekend</h2>
                    <p>Meet your team, create a project, and share what you build.</p>
                </div>
                <div className="space-apps-schedule-grid">
                    {schedule.map((day) => (
                        <article className="space-apps-day" key={day.day}>
                            <div className="space-apps-day-heading">
                                <span className="space-apps-day-number" aria-hidden="true">{day.day}</span>
                                <div>
                                    <p>{day.date}</p>
                                    <h3>{day.title}</h3>
                                </div>
                            </div>
                            <dl>
                                {day.events.map((event) => (
                                    <div className="space-apps-schedule-row" key={event.description}>
                                        <dt>{event.time}</dt>
                                        <dd>{event.description}</dd>
                                    </div>
                                ))}
                            </dl>
                        </article>
                    ))}
                </div>
            </div>
        </section>

        <section className="space-apps-partners" aria-labelledby="space-apps-partners-title">
            <div className="space-apps-shell space-apps-partners-grid">
                <div className="space-apps-partners-copy">
                    <p className="space-apps-eyebrow">Local partners</p>
                    <h2 id="space-apps-partners-title">Brought to Kansas City by</h2>
                    <p>YouthHackKC and KUMC are hosting the local event.</p>
                </div>
                <div className="space-apps-partner-logos">
                    <div className="space-apps-partner">
                        <div className="space-apps-partner-image space-apps-partner-image-yhkc">
                            <img src="/logo.png" alt="YouthHackKC logo" width={1000} height={1000} loading="lazy" />
                        </div>
                        <p>YouthHackKC</p>
                    </div>
                    <div className="space-apps-partner">
                        <div className="space-apps-partner-image space-apps-partner-image-kumc">
                            <img src="/sponsors/kumc.png" alt="The University of Kansas Medical Center logo" width={546} height={539} loading="lazy" />
                        </div>
                        <p>KUMC</p>
                    </div>
                </div>
            </div>
        </section>

        <section className="space-apps-register" aria-labelledby="space-apps-register-title">
            <div className="space-apps-shell space-apps-register-grid">
                <div>
                    <p className="space-apps-eyebrow">November 14–15, 2026 · KUMC</p>
                    <h2 id="space-apps-register-title">Join the Kansas City event.</h2>
                </div>
                <a className="space-apps-button" href={registrationUrl} target="_blank" rel="noopener noreferrer">
                    Register now <ArrowUpRight size={20} aria-hidden="true" />
                </a>
            </div>
        </section>
    </div>
);

export default NASAHackathon;
