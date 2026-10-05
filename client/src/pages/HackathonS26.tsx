import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Sponsors from "@/components/Sponsors";
import { Badge } from "@/components/ui/badge";
import {
    Building2, BriefcaseBusiness, ChevronLeft, ChevronRight,
    HeartPulse, Lightbulb, Trophy,
} from "lucide-react";

const trackCards = [
    {
        title: "Fintech Track",
        sponsor: "Financial technology and innovation",
        icon: Building2,
        description: "Participants built technical solutions to financial problems, exploring tools, platforms, and practical software for the future of finance.",
        accent: "primary",
    },
    {
        title: "Biotech Track",
        sponsor: "Research-driven and innovation-focused",
        icon: Lightbulb,
        description: "Participants explored health, biology, and science-backed ideas to address real-world problems.",
        accent: "accent",
    },
    {
        title: "Wellness Track",
        sponsor: "Sponsored by Garmin",
        icon: HeartPulse,
        description: "Participants created apps and tools focused on movement, health, focus, and everyday wellness.",
        accent: "primary",
    },
    {
        title: "Business Operations Track",
        sponsor: "Sponsored by Rebulk",
        icon: BriefcaseBusiness,
        description: "Participants built business-focused solutions addressing real operational challenges faced by organizations.",
        accent: "accent",
    },
];

// Team names, projects, and prizes are taken from award slides 15–17.
const winnerCards = [
    {
        place: "1st Place",
        title: "Team BG",
        project: "Protein Explore",
        prize: "$400 prize",
        description: "Team BG earned the first-place grand award with Protein Explore.",
        accent: "primary",
    },
    {
        place: "2nd Place",
        title: "The Chefs",
        project: "LocalMesh",
        prize: "$300 prize",
        description: "The Chefs earned the second-place grand award with LocalMesh.",
        accent: "accent",
    },
    {
        place: "3rd Place",
        title: "Apple",
        project: "Reset",
        prize: "$200 prize",
        description: "Apple earned the third-place grand award with Reset.",
        accent: "primary",
    },
];

const sponsorNames = ["Garmin", "Rebulk", "Sohum Systems LLC"];

const eventPhotos = [
    "IMG_2875.png",
    "IMG_2906.png",
    "IMG_2910.png",
    "IMG_2932.png",
    "IMG_2937.png",
    "IMG_2938.png",
    "IMG_2939.png",
    "IMG_2941.png",
    "IMG_2946.png",
    "IMG_2950.png",
].map((filename) => `/Hackathon_S26/${filename}`);

const EventGallery = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [failedImages, setFailedImages] = useState<string[]>([]);
    const currentPhoto = eventPhotos[currentIndex];

    const showPhoto = (index: number) => {
        setCurrentIndex((index + eventPhotos.length) % eventPhotos.length);
    };

    const markImageFailed = (src: string) => {
        setFailedImages((images) => images.includes(src) ? images : [...images, src]);
    };

    const controlClass = "flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white transition-colors hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";

    return (
        <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Summer 2026 hackathon photos"
            tabIndex={0}
            className="space-y-3 rounded-2xl border border-white/10 bg-card/50 p-3 sm:p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            onKeyDown={(event) => {
                if (event.target !== event.currentTarget) return;
                if (event.key === "ArrowLeft") {
                    event.preventDefault();
                    showPhoto(currentIndex - 1);
                } else if (event.key === "ArrowRight") {
                    event.preventDefault();
                    showPhoto(currentIndex + 1);
                }
            }}
        >
            <div
                id="summer-2026-current-photo"
                role="group"
                aria-label={`Photo ${currentIndex + 1} of ${eventPhotos.length}`}
                className="relative aspect-video overflow-hidden rounded-xl bg-black"
            >
                {failedImages.includes(currentPhoto) ? (
                    <div className="flex h-full items-center justify-center p-6 text-center text-white" role="status">
                        This photo could not be loaded.
                    </div>
                ) : (
                    <img
                        key={currentPhoto}
                        src={currentPhoto}
                        alt={`Summer 2026 hackathon photo ${currentIndex + 1}`}
                        width={4032}
                        height={2268}
                        decoding="async"
                        className="h-full w-full object-contain"
                        onError={() => markImageFailed(currentPhoto)}
                    />
                )}
                <button type="button" className={`${controlClass} absolute left-2 top-1/2 -translate-y-1/2 sm:left-4`} aria-label="Previous photo" aria-controls="summer-2026-current-photo" onClick={() => showPhoto(currentIndex - 1)}>
                    <ChevronLeft className="h-6 w-6" aria-hidden="true" />
                </button>
                <button type="button" className={`${controlClass} absolute right-2 top-1/2 -translate-y-1/2 sm:right-4`} aria-label="Next photo" aria-controls="summer-2026-current-photo" onClick={() => showPhoto(currentIndex + 1)}>
                    <ChevronRight className="h-6 w-6" aria-hidden="true" />
                </button>
            </div>
            <p className="text-center text-sm text-muted-foreground" aria-live="polite" aria-atomic="true">{currentIndex + 1} / {eventPhotos.length}</p>
        </div>
    );
};

const HackathonS26 = () => (
    <div className="container mx-auto space-y-20 px-6 py-12">
        <section className="mx-auto max-w-5xl space-y-6 text-center">
            <Badge variant="outline" className="border-primary/30 px-4 py-1 text-sm text-primary-glow">
                Summer 2026 Hackathon · Completed
            </Badge>
            <h1 className="font-heading text-5xl font-bold leading-tight md:text-7xl">
                YouthHackKC <span className="bg-primary bg-clip-text text-transparent">S26</span>
            </h1>
            <div className="space-y-5 font-body text-xl leading-relaxed text-muted-foreground md:text-2xl">
                <p>Our Summer 2026 hackathon was our biggest yet, bringing together over 40 participants from across the Kansas City area with support from Garmin, Rebulk, and Sohum Systems LLC.</p>
                <p>Students built innovative projects across four tracks: Fintech, Biotech, Wellness, and Business Operations.</p>
                <p>Congratulations to Team BG for taking first place with Protein Explore!</p>
            </div>
        </section>

        <section className="space-y-10" aria-labelledby="tracks-heading">
            <div className="mx-auto max-w-3xl space-y-4 text-center lg:mx-0 lg:text-left">
                <h2 id="tracks-heading" className="font-heading text-4xl font-bold md:text-5xl">The <span className="bg-accent bg-clip-text text-transparent">Tracks</span></h2>
                <p className="text-lg text-muted-foreground">Participants chose from four challenge areas and built projects addressing problems within each track.</p>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {trackCards.map((track) => {
                    const Icon = track.icon;
                    const isPrimary = track.accent === "primary";
                    return (
                        <Card key={track.title} className={`overflow-hidden border-white/10 bg-card/50 backdrop-blur-sm ${isPrimary ? "hover:border-primary/40" : "hover:border-accent/40"}`}>
                            <CardHeader>
                                <div className="flex items-center justify-between gap-4">
                                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${isPrimary ? "bg-primary/10 text-primary-glow" : "bg-accent/10 text-accent"}`}><Icon className="h-6 w-6" aria-hidden="true" /></div>
                                    <Badge variant="outline" className="border-white/10 text-xs text-foreground/80">Track</Badge>
                                </div>
                                <CardTitle className="mt-4 font-heading text-2xl">{track.title}</CardTitle>
                                <CardDescription className="text-sm text-primary-glow">{track.sponsor}</CardDescription>
                            </CardHeader>
                            <CardContent><p className="leading-relaxed text-muted-foreground">{track.description}</p></CardContent>
                        </Card>
                    );
                })}
            </div>
        </section>

        <section className="space-y-10" aria-labelledby="winners-heading">
            <div className="mx-auto max-w-3xl space-y-4 text-center lg:mx-0 lg:text-left">
                <h2 id="winners-heading" className="font-heading text-4xl font-bold md:text-5xl">The <span className="bg-accent bg-clip-text text-transparent">Winners</span></h2>
                <p className="text-lg text-muted-foreground">Congratulations to our Summer 2026 grand award winners.</p>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {winnerCards.map((winner) => (
                    <Card key={winner.place} className={`overflow-hidden border-white/10 bg-card/50 backdrop-blur-sm ${winner.accent === "primary" ? "hover:border-primary/40" : "hover:border-accent/40"}`}>
                        <CardHeader>
                            <div className="flex items-center justify-between gap-4">
                                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${winner.accent === "primary" ? "bg-primary/10 text-primary-glow" : "bg-accent/10 text-accent"}`}><Trophy className="h-6 w-6" aria-hidden="true" /></div>
                                <Badge variant="outline" className="border-white/10 text-xs text-foreground/80">{winner.place}</Badge>
                            </div>
                            <CardTitle className="mt-4 font-heading text-2xl">{winner.title}</CardTitle>
                            <CardDescription className="text-primary-glow">{winner.project} · {winner.prize}</CardDescription>
                        </CardHeader>
                        <CardContent><p className="leading-relaxed text-muted-foreground">{winner.description}</p></CardContent>
                    </Card>
                ))}
            </div>
        </section>

        <section className="mx-auto max-w-5xl space-y-6" aria-labelledby="gallery-heading">
            <div className="space-y-3 text-center">
                <h2 id="gallery-heading" className="font-heading text-4xl font-bold md:text-5xl">Event <span className="bg-primary bg-clip-text text-transparent">Photos</span></h2>
                <p className="text-lg text-muted-foreground">Photos from our Summer 2026 hackathon.</p>
            </div>
            <EventGallery />
        </section>

        <section className="space-y-5 text-center" aria-labelledby="sponsors-heading">
            <Sponsors title="Huge thanks to our sponsors!"/>
        </section>
    </div>
);

export default HackathonS26;
