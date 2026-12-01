import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code, Brain, Rocket, Trophy, Briefcase, GraduationCap, Earth } from "lucide-react";

const About = () => {
    return (
        <div className="container mx-auto px-6 py-12 space-y-24">
            {/* Mission Section */}
            <section className="text-center max-w-4xl mx-auto space-y-8 animate-fade-in">
                <h1 className="text-5xl md:text-7xl font-heading font-bold">
                    Our <span className="bg-primary bg-clip-text text-transparent">Mission</span>
                </h1>
                <p className="text-xl md:text-2xl text-muted-foreground font-body leading-relaxed">
                    YouthHackKC goes beyond learning to code, focusing more on learning to build impactful solutions to meaningful problems. We are bridging the gap in tech and entrepreneurship education for K-12 students in Kansas City.
                </p>
                <p className="text-l md:text-xl text-muted-foreground font-body leading-relaxed">
                    Madhava and Smayan noticed that nearly every single hackathon in the KCMO area was limited to college students, leaving a huge gap in the market for high schoolers looking to explore tech and innovation. Madhava and Smayan seek to bridge that gap through YouthHackKC.
                </p>
            </section>

            {/* Founders Section */}
            <section className="space-y-12">
                <h2 className="text-4xl md:text-5xl font-heading font-bold text-center">
                    Meet the <span className="bg-accent bg-clip-text text-transparent">Founders</span>
                </h2>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Madhava */}
                    <Card className="bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/50 transition-all duration-300 hover:shadow-glow group animate-slide-up" style={{ animationDelay: '0.2s' }}>
                        <CardContent className="p-8 space-y-6">
                            <div className="columns-2 space-y-2">
                                <div className="flex-col">
                                    <h3 className="text-3xl font-heading font-bold">Madhava Bhadriraju</h3>
                                    <h5 className="text-l mt-3 font-heading text-primary">Cofounder and President</h5>
                                </div>
                                <img src="/Headshots/Madhava.jpeg" width="150px" className="rounded-full ml-auto"></img>
                            </div>
                            <p className="text-muted-foreground leading-relaxed">
                                An aspiring technical entrepreneur, Madhava has seen firsthand the barriers to entry for high school students. He conducts deep learning research on pulsar signals, and is passionate about building computational tools that solve real problems.
                            </p>
                            <div className="space-y-3">
                                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                    <Trophy className="w-4 h-4 text-accent" />
                                    <span>HackKU Collegiate Track 3rd Place</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                    <Brain className="w-4 h-4 text-accent" />
                                    <span>IEEE Accepted Applied ML Research</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                    <Briefcase className="w-4 h-4 text-accent" />
                                    <span>Engineering Intern at YC-backed startup</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Smayan */}
                    <Card className="bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/50 transition-all duration-300 hover:shadow-glow group animate-slide-up" style={{ animationDelay: '0.4s' }}>
                        <CardContent className="p-8 space-y-6">
                            <div className="columns-2 space-y-2">
                                <div className="flex-col">
                                    <h3 className="text-3xl font-heading font-bold">Smayan Khot</h3>
                                    <h5 className="text-l mt-3 font-heading text-primary">Cofounder and Vice President</h5>
                                </div>
                                <img src="/Headshots/Smayan.png" width="150px" className="rounded-full ml-auto"></img>
                            </div>

                            <p className="text-muted-foreground leading-relaxed">
                                An aspiring engineer with extensive research experience. Smayan identified a lack of true CS opportunities in the KCMO area and sought to build YouthHackKC to fill that gap.
                            </p>

                            <div className="space-y-3">
                                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                    <Trophy className="w-4 h-4 text-accent" />
                                    <span>KU High School Design Competition</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                    <Earth className="w-4 h-4 text-accent" />
                                    <span>NASA Intern</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                    <Rocket className="w-4 h-4 text-accent" />
                                    <span>Blue Valley CAPS FRC Team</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </section>
        </div>
    );
};

export default About;
