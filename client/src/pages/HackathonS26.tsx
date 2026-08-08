import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, Building2, ChefHat, Gamepad2, HeartPulse, Lightbulb, Network, Trophy } from "lucide-react";

const formUrl = "https://docs.google.com/forms/d/e/1FAIpQLSeS4aWrOQjQUEACrqcuovwTY-zl1yDFqPy88zEqvM-heyp1sg/viewform?usp=sharing&ouid=104566685506387611880";

const trackCards = [
    {
        title: "Fintech Track",
        sponsor: "Building a technical solution to a financial proble",
        icon: Building2,
        description: "Build financial tools, payment experiences, and practical software for the future of money.",
        accent: "primary",
    },
    {
        title: "Biotech Track",
        sponsor: "Research-driven and innovation-focused",
        icon: Lightbulb,
        description: "Explore health, biology, and science-backed ideas that solve real-world problems.",
        accent: "accent",
    },
    {
        title: "Productivity / Fitness Track",
        sponsor: "Sponsored by Garmin",
        icon: HeartPulse,
        description: "Create apps and tools that improve movement, health, focus, and everyday efficiency.",
        accent: "primary",
    },
    {
        title: "Pitch Track",
        sponsor: "For no-code builders and idea-first teams",
        icon: Gamepad2,
        description: "Bring your best concept, outline the product, and pitch it with confidence.",
        accent: "accent",
    },
];

const sponsorNames = ["Garmin", "Rebulk", "Sohum Systems LLC", "and more tech and finance companies in the KCMO area"];

const HackathonS26 = () => {
    return (
        <div className="container mx-auto px-6 py-12 space-y-20">
            <section className="text-center max-w-5xl mx-auto space-y-6 animate-fade-in">
                <Badge variant="outline" className="mx-auto border-primary/30 text-primary-glow px-4 py-1 text-sm">
                    Summer 2026 Hackathon
                </Badge>
                <h1 className="text-5xl md:text-7xl font-heading font-bold leading-tight">
                    YouthHackKC <span className="bg-primary bg-clip-text text-transparent">S26</span>
                </h1>
                <p className="text-xl md:text-2xl text-muted-foreground font-body leading-relaxed max-w-3xl mx-auto">
                    Our next hackathon is shaping up to be our biggest yet, with pending sponsorships from Garmin, T-Mobile, C2FO, and more tech and finance companies in the KCMO area.
                    <br></br><br></br>
                    Date: 08/15/2026
                    <br></br>
                    Time: 08:00 AM - 06:00 PM
                    <br></br>
                    Venue: Olathe Health Education Center
                </p>
            </section>

            <section className="grid md:grid-cols-3 gap-6">
                <Card className="bg-card/50 backdrop-blur-sm border-white/10 hover:border-primary/40 transition-all duration-300 animate-slide-up" style={{ animationDelay: "0.15s" }}>
                    <CardContent className="p-8 space-y-4 text-center">
                        <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary-glow mx-auto flex items-center justify-center">
                            <Trophy className="w-7 h-7" />
                        </div>
                        <div className="text-4xl font-heading font-bold">$1000</div>
                        <p className="text-muted-foreground">in prizes for winning teams and standout projects.</p>
                    </CardContent>
                </Card>

                <Card className="bg-card/50 backdrop-blur-sm border-white/10 hover:border-accent/40 transition-all duration-300 animate-slide-up" style={{ animationDelay: "0.3s" }}>
                    <CardContent className="p-8 space-y-4 text-center">
                        <div className="w-14 h-14 rounded-2xl bg-accent/10 text-accent mx-auto flex items-center justify-center">
                            <ChefHat className="w-7 h-7" />
                        </div>
                        <div className="text-4xl font-heading font-bold">Food</div>
                        <p className="text-muted-foreground">Free meals and snacks to keep teams building all day.</p>
                    </CardContent>
                </Card>

                <Card className="bg-card/50 backdrop-blur-sm border-white/10 hover:border-primary/40 transition-all duration-300 animate-slide-up" style={{ animationDelay: "0.45s" }}>
                    <CardContent className="p-8 space-y-4 text-center">
                        <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary-glow mx-auto flex items-center justify-center">
                            <Network className="w-7 h-7" />
                        </div>
                        <div className="text-4xl font-heading font-bold">Network</div>
                        <p className="text-muted-foreground">Meet mentors, sponsors, judges, and other students.</p>
                    </CardContent>
                </Card>
            </section>
            <section>
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger>
                            What is a Hackathon?
                        </AccordionTrigger>
                        <AccordionContent>
                            A hackathon is an event where students form teams of 3-5 participants to come up with an innovative solution to a real world problem outlined at the start of the event. Teams can compete in one of many tracks, or specific problem areas. Teams will develop a prototype and a pitch for their product and will be judged by industry experts.<br></br><br></br>During the event, there will be a couple of workshops, that allow students to learn more about app-building, entrepreneurship, and can serve as great networking opportunities. Specifically, there will be a beginner workshop at the start of the event that is perfect for students who are unsure about hackathons or programming in general.<br></br><br></br>There will also be food and cash prizes!
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger>
                            Who should compete? How do I know if this event is right for me?
                        </AccordionTrigger>
                        <AccordionContent>
                            We welcome all middle and high schoolers regardless of interest or skill level. Hackathons are not just computer science competitions; they allow students with all sorts of interests, from history to medicine to business, to explore how they can apply those interests to address real world problems. Hackathons are also a great way to learn foundational AI and programming skills, to meet other students with diverse interests, and to connect with industry experts.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger>
                            When is the Event? Where is it?
                        </AccordionTrigger>
                        <AccordionContent>
                            The hackathon will take place on Saturday, August 15th, 2026 at the Olathe Health Education Center from 08:00 AM to 06:00 PM.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-4">
                        <AccordionTrigger>
                            Can I use AI?
                        </AccordionTrigger>
                        <AccordionContent>
                            Yes! We highly encourage students to leverage AI to help them build their projects. It can significantly expedite the development process, and it's very challenging to build a high-quality prototype in 10 hours without AI. However, it's important to note that AI makes mistakes and the user should still understand their core product and tech stack. It should also not replace the ideation and creativity of the team. Students should be able to explain their product and how it works, even if they used AI to help build it.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-5">
                        <AccordionTrigger>
                            I've never competed in a hackathon or never coded before. Is this event right for me?
                        </AccordionTrigger>
                        <AccordionContent>
                            As this is our first large-scale hackathon, and one of the very first high school hackathons in the Greater Kansas City area, our event is specifically targeted toward beginners and nontechnical students. We want to make sure that all students feel welcome and supported, and that they have a great experience at our event.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </section>
            <section className="grid xl:grid-cols-[minmax(0,1fr)_minmax(800px,800px)] gap-8 items-start">
                <div className="space-y-10">
                    <div className="text-center max-w-3xl mx-auto space-y-4 lg:text-left lg:mx-0">
                        <h2 className="text-4xl md:text-5xl font-heading font-bold">
                            Current <span className="bg-accent bg-clip-text text-transparent">Tracks</span>
                        </h2>
                    </div>

                    <div className="space-y-6 max-w-3xl mx-auto lg:mx-0">
                        {trackCards.map((track, index) => {
                            const Icon = track.icon;
                            const isPrimary = track.accent === "primary";

                            return (
                                <Card
                                    key={track.title}
                                    className={`bg-card/50 backdrop-blur-sm overflow-hidden transition-all duration-300 animate-slide-up border-white/10 ${isPrimary ? "hover:border-primary/40" : "hover:border-accent/40"}`}
                                    style={{ animationDelay: `${0.2 + index * 0.15}s` }}
                                >
                                    <CardHeader>
                                        <div className="flex items-center justify-between gap-4">
                                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${isPrimary ? "bg-primary/10 text-primary-glow" : "bg-accent/10 text-accent"}`}>
                                                <Icon className="w-6 h-6" />
                                            </div>
                                            <Badge variant="outline" className="border-white/10 text-foreground/80 text-xs">
                                                Track
                                            </Badge>
                                        </div>
                                        <CardTitle className="text-2xl font-heading mt-4">{track.title}</CardTitle>
                                        <CardDescription className="text-sm text-primary-glow">{track.sponsor}</CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-muted-foreground leading-relaxed">{track.description}</p>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>
                </div>

                <Card className="bg-card/50 backdrop-blur-sm border-white/10 overflow-hidden animate-slide-up sticky top-24" style={{ animationDelay: "0.35s" }}>
                    <CardHeader>
                        <CardTitle className="text-2xl font-heading">Register Interest</CardTitle>
                        <CardDescription>
                            Use the embedded form below or open it in a new tab.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="rounded-2xl border border-white/10 bg-white/5 overflow-hidden">
                            <iframe
                                src={`${formUrl}&embedded=true`}
                                width="100%"
                                height="920"
                                frameBorder="0"
                                marginHeight={0}
                                marginWidth={0}
                                title="YouthHackKC S26 registration form"
                                className="block"
                            >
                                Loading…
                            </iframe>
                        </div>
                        <Button asChild className="w-full">
                            <a href={formUrl} target="_blank" rel="noopener noreferrer">
                                Open Registration Form
                                <ArrowUpRight className="w-4 h-4 ml-2" />
                            </a>
                        </Button>
                    </CardContent>
                </Card>
            </section>
        </div>
    );
};

export default HackathonS26;