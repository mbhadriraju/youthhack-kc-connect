import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Calendar, MapPin, Trophy, Users, Star, FileChartColumn, Lightbulb } from "lucide-react";
import { useEffect } from "react";

const Opportunities = () => {
    const scrollToTutoring = () => {
        const element = document.getElementById('tutoring-signup');
        element?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        const script = document.createElement("script");
        script.src = "https://assets.calendly.com/assets/external/widget.js";
        script.async = true;
        document.body.appendChild(script);

        return () => {
            document.body.removeChild(script);
        };
    }, []);

    return (
        <div className="container mx-auto px-6 py-12 space-y-20">
            <div className="text-center space-y-4 animate-fade-in">
                <h1 className="text-5xl md:text-7xl font-heading font-bold">
                    Opportunities & <span className="bg-primary bg-clip-text text-transparent">Events</span>
                </h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-body">
                    Hackathons, workshops, and tutoring sessions.
                </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* NASA Space Apps Challenge */}
                <Card className="bg-card/50 backdrop-blur-sm border-primary/20 overflow-hidden flex flex-col hover:border-primary transition-all duration-300 hover:shadow-glow group animate-slide-up relative" style={{ animationDelay: '0.6s' }}>
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-accent opacity-20 group-hover:opacity-40 blur transition duration-500"></div>
                    <div className="relative h-full flex flex-col bg-card/90 backdrop-blur-sm">
                        <div className="aspect-video relative overflow-hidden shrink-0">
                            <img
                                src="/SpaceApps/cover.png"
                                alt="2026 NASA Space Apps Challenge"
                                className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                            />
                            <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md text-white text-xs px-2 py-1 rounded-full">
                                Completed
                            </div>
                        </div>
                        <CardHeader>
                            <CardTitle className="text-2xl font-heading">2026 NASA Space Apps Challenge</CardTitle>
                            <CardDescription className="flex items-center gap-2">
                                <Calendar className="w-4 h-4" /> Nov 14-15th, 2026
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4 flex-grow">
                            <p className="text-muted-foreground text-sm font-body">
                                A 2-day local event for the international NASA Space Apps Challenge. It was incredibly successful with over 50 competitors across the Midwest!
                                <br></br><br></br>Congrats to <i>The Mules</i> and <i>Health in Space</i>, our global nominees!
                            </p>
                            <div className="space-y-2">
                                <div className="flex items-center gap-2 text-sm font-medium">
                                    <FileChartColumn className="w-4 h-4" />
                                    <span>Real NASA Open Data</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-accent">
                                    <Lightbulb className="w-4 h-4" />
                                    <span>Earth and Space Innovation</span>
                                </div>
                            </div>
                        </CardContent>
                        <a
                            href="https://www.spaceappschallenge.org/2026/local-events/kansas-city/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full p-4 py-6 mt-auto">
                            <Button className="w-full">
                                Learn More
                            </Button>
                        </a>
                    </div>
                </Card>

                {/* Hackathon S26 */}
                <Card className="bg-card/50 backdrop-blur-sm border-primary/20 overflow-hidden flex flex-col hover:border-primary transition-all duration-300 hover:shadow-glow group animate-slide-up relative" style={{ animationDelay: '0.2s' }}>
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-accent opacity-20 group-hover:opacity-40 blur transition duration-500"></div>
                    <div className="relative h-full flex flex-col bg-card/90 backdrop-blur-sm">
                        <div className="aspect-video relative overflow-hidden shrink-0">
                            <img
                                src="/Hackathon_S26/IMG_2875.png"
                                alt="YouthHackKC S26"
                                className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                            />
                            <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md text-white text-xs px-2 py-1 rounded-full">
                                Completed
                            </div>
                        </div>
                        <CardHeader>
                            <CardTitle className="text-2xl font-heading">YouthHackKC S26</CardTitle>
                            <CardDescription className="flex items-center gap-2">
                                <Calendar className="w-4 h-4" /> Aug 15th, 2026
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4 flex-grow">
                            <p className="text-muted-foreground text-sm font-body">
                                Our biggest event yet! It was a huge success, as we had students from all over the Kansas City area come together to learn, build, and compete in a 10-hour hackathon!
                                <br></br><br></br>Congrats to <i>Team BG</i> for winning 1st place with "Protein Explore"!
                            </p>
                            <div className="space-y-2">
                                <div className="flex items-center gap-2 text-sm text-primary-glow font-medium">
                                    <Trophy className="w-4 h-4" />
                                    <span>&gt;$1000 in Prizes</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-foreground/80">
                                    <Star className="w-4 h-4" />
                                    <span>Industry Experts & Judges</span>
                                </div>
                            </div>
                        </CardContent>
                        <a
                            href="/hackathon-s26"
                            className="w-full p-4 py-6 mt-auto">
                            <Button className="w-full">
                                Learn More
                            </Button>
                        </a>
                    </div>
                </Card>

                {/* Hackathon W26 (Past) */}
                <Card className="bg-card/50 backdrop-blur-sm border-primary/20 overflow-hidden flex flex-col hover:border-primary transition-all duration-300 hover:shadow-glow group animate-slide-up relative" style={{ animationDelay: '0.2s' }}>
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-accent opacity-20 group-hover:opacity-40 blur transition duration-500"></div>
                    <div className="relative h-full flex flex-col bg-card/90 backdrop-blur-sm">
                        <div className="aspect-video relative overflow-hidden shrink-0">
                            <img
                                src="/Hackathon 1.png"
                                alt="YouthHackKC W26"
                                className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                            />
                            <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md text-white text-xs px-2 py-1 rounded-full">
                                Completed
                            </div>
                        </div>
                        <CardHeader>
                            <CardTitle className="text-2xl font-heading">YouthHackKC W26</CardTitle>
                            <CardDescription className="flex items-center gap-2">
                                <Calendar className="w-4 h-4" /> Jan 10th, 2026
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4 flex-grow">
                            <p className="text-muted-foreground text-sm font-body">
                                Our winter hackathon at Johnson County Corinth Library brought together students for a day of coding, learning, and building innovative projects.
                                <br></br><br></br>Congrats to <i>The People</i> for winning 1st place!
                            </p>
                        </CardContent>
                    </div>
                </Card>

                {/* Tutoring (Ongoing) */}
                <Card className="bg-card/50 backdrop-blur-sm border-accent/20 overflow-hidden flex flex-col hover:border-accent transition-all duration-300 hover:shadow-glow group animate-slide-up relative" style={{ animationDelay: '0.4s' }}>
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-accent to-accent opacity-20 group-hover:opacity-40 blur transition duration-500"></div>
                    <div className="relative h-full flex flex-col bg-card/90 backdrop-blur-sm">
                        <div className="aspect-video relative overflow-hidden shrink-0 bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                            <Users className="w-16 h-16 text-accent" />
                        </div>
                        <CardHeader>
                            <CardTitle className="text-2xl font-heading">1-on-1 Tutoring</CardTitle>
                            <CardDescription className="flex items-center gap-2">
                                <Calendar className="w-4 h-4" /> Ongoing
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4 flex-grow">
                            <p className="text-muted-foreground text-sm font-body">
                                Get personalized help with coding projects, AP CS prep, or learning new technologies from experienced mentors.
                            </p>
                            <div className="flex flex-wrap gap-2">
                                <span className="text-xs bg-white/5 px-2 py-1 rounded-full">Python</span>
                                <span className="text-xs bg-white/5 px-2 py-1 rounded-full">Web Dev</span>
                                <span className="text-xs bg-white/5 px-2 py-1 rounded-full">Java</span>
                            </div>
                        </CardContent>
                        <CardFooter className="w-full p-4 py-6 mt-auto">
                            <Button onClick={scrollToTutoring} className="w-full">
                                Book a Session
                            </Button>
                        </CardFooter>
                    </div>
                </Card>
            </div>

            {/* Tutoring Signup Section */}
            <div id="tutoring-signup" className="pt-20 border-t border-white/10 animate-fade-in">
                <div className="max-w-4xl mx-auto bg-card/30 backdrop-blur-md rounded-2xl p-8 border border-white/5">
                    <div className="text-center mb-8">
                    <h2 className="text-3xl font-heading font-bold mb-4">Book a Tutoring Session</h2>
                    <p className="text-muted-foreground">
                        Schedule your free initial consultation with one of our mentors.
                    </p>
                    </div>

                    {/* Calendly Inline Widget */}
                    <div
                    className="calendly-inline-widget w-full rounded-xl border border-white/10"
                    data-url="https://calendly.com/youthhackkc/tutoring-consultation"
                    style={{ minWidth: "320px", height: "700px" }}
                    ></div>
                </div>
                <div className="flex justify-center mt-4 text-center">
                    <a
                        href="https://calendly.com/youthhackkc/tutoring-consultation"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition w-1/3 text-center mx-4"
                    >
                        Open Tutoring Registration
                    </a>
                </div>
            </div>
        </div>
    );
};

export default Opportunities;
