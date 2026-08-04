import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

const sponsors = [
    { name: "Garmin", src: "/sponsors/garmin.png", url: "https://garmin.com" },
    { name: "Rebulk", src: "/sponsors/rebulk.png", url: "https://rebulk.com" },
    { name: "Sohum Systems", src: "/sponsors/sohum.png", url: "https://sohumsystems.com" },
];

const Sponsors = () => {
    return (
        <section className="py-20 px-6 relative overflow-hidden">
            <div className="container mx-auto relative z-10 text-center space-y-8 animate-fade-in">
                <h2 className="text-4xl md:text-5xl font-heading font-bold">
                    Our <span className="bg-primary bg-clip-text text-transparent">Sponsors</span>
                </h2>

                <div className="flex flex-wrap items-center justify-center gap-10 md:gap-16 py-6">
                    {sponsors.map((sponsor) => (
                        <a
                            key={sponsor.name}
                            href={sponsor.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Visit ${sponsor.name} website`}
                            className="block transition-transform duration-150 hover:scale-101 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 rounded-md"
                        >
                            <img
                                src={sponsor.src}
                                alt={sponsor.name}
                                className="h-16 md:h-24 lg:h-32 w-auto object-contain"
                                loading="lazy"
                            />
                        </a>
                    ))}
                </div>

                <p className="text-xl text-muted-foreground max-w-5xl mx-auto">
                    We are currently looking for sponsors to help us empower the next generation of tech leaders.
                </p>

                <Link to="/support">
                    <Button variant="hero" size="lg" className="group mt-4">
                        <Heart className="mr-2 h-5 w-5" />
                        Support YHKC
                    </Button>
                </Link>
            </div>
        </section>
    );
};

export default Sponsors;
