import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, ArrowRight, Building2, CheckCircle, Heart, Loader2, Trophy, Users } from "lucide-react";
import { useMemo, useState } from "react";

type Donation = {
    id: string;
    amount_cents: number;
    donor: {
        name: string | null;
        anonymous: boolean;
        avatar?: string | null;
    };
    date: string;
    status: string;
};

type DonorSummary = {
    id: string;
    donorName: string;
    amount_cents: number;
    avatar?: string | null;
    anonymous: boolean;
    latestDate: string;
};

const donationGoalCents = 500000;
const donorsPerPage = 5;

const formatCurrency = (amountCents: number) =>
    new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
    }).format(amountCents / 100);

const formatDate = (date: string) =>
    new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    }).format(new Date(date));

const fetchDonations = async (): Promise<Donation[]> => {
    const response = await fetch("/api/hcb/donations");

    if (!response.ok) {
        throw new Error("Unable to load donations");
    }

    return response.json();
};

const Donate = () => {
    const [donorPage, setDonorPage] = useState(0);

    const { data: donations = [], isLoading, isError, refetch } = useQuery({
        queryKey: ["hcb-donations"],
        queryFn: fetchDonations,
    });

    const depositedDonations = useMemo(
        () => donations.filter((donation) => donation.status === "deposited" || donation.status === "in_transit"),
        [donations],
    );

    const totalRaisedCents = useMemo(
        () => depositedDonations.reduce((total, donation) => total + donation.amount_cents, 0),
        [depositedDonations],
    );

    const topDonors = useMemo(() => {
        const donorTotals = new Map<string, DonorSummary>();

        depositedDonations.forEach((donation) => {
            const donorName = donation.donor.anonymous ? "Anonymous donor" : donation.donor.name || "Anonymous donor";
            const donorKey = donation.donor.anonymous ? donation.id : donorName;
            const existingDonor = donorTotals.get(donorKey);

            if (existingDonor) {
                existingDonor.amount_cents += donation.amount_cents;
                existingDonor.latestDate = new Date(donation.date) > new Date(existingDonor.latestDate)
                    ? donation.date
                    : existingDonor.latestDate;
                return;
            }

            donorTotals.set(donorKey, {
                id: donorKey,
                donorName,
                amount_cents: donation.amount_cents,
                avatar: donation.donor.avatar,
                anonymous: donation.donor.anonymous,
                latestDate: donation.date,
            });
        });

        return [...donorTotals.values()].sort((first, second) => second.amount_cents - first.amount_cents);
    }, [depositedDonations]);

    const totalDonorPages = Math.max(1, Math.ceil(topDonors.length / donorsPerPage));
    const visibleDonors = topDonors.slice(donorPage * donorsPerPage, donorPage * donorsPerPage + donorsPerPage);
    const progressValue = Math.min(100, Math.round((totalRaisedCents / donationGoalCents) * 100));

    return (
        <div className="container mx-auto px-6 py-12 flex flex-col items-center justify-center min-h-[80vh] animate-fade-in">
            <div className="text-center space-y-4 mb-12">
                <h1 className="text-5xl md:text-7xl font-heading font-bold">
                    Make a <span className="bg-primary bg-clip-text text-transparent">Donation</span>
                </h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-body">
                    Help fund YouthHackKC S26 in early-mid August 2026, including prizes, meals, workshop materials, and student-built projects.
                </p>
            </div>

            <Card className="w-full bg-card/50 backdrop-blur-sm border-white/10 overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-glow">
                <CardHeader className="text-center pb-2">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 text-primary-glow animate-pulse">
                        <Heart className="w-8 h-8" />
                    </div>
                    <CardTitle className="text-3xl font-heading">Support Our Mission</CardTitle>
                    <CardDescription className="text-md">
                        We're partially funded by sponsors such as Garmin and C2FO. However, we're also looking for donations to fully cover key expenses. <br></br>Donations run through Hack Club Bank, our 501(c)(3) fiscal sponsor.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8 p-8">
                    <div className="bg-white/5 rounded-xl p-6 border border-white/10 flex items-start gap-4">
                        <Building2 className="w-6 h-6 text-accent shrink-0 mt-1" />
                        <div className="space-y-2">
                            <h3 className="font-heading font-bold text-lg">501(c)(3) Fiscal Sponsorship</h3>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                                YouthHackKC is a fiscally sponsored nonprofit organization operating under The Hack Foundation (Hack Club Bank). This means your donations are tax-deductible to the fullest extent of the law.
                            </p>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-primary/20 bg-primary/5 p-5 space-y-4">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                            <div>
                                <div className="flex items-center gap-2 text-sm text-primary-glow">
                                    <Trophy className="w-4 h-4" />
                                    Summer 2026 fundraising
                                </div>
                                <div className="mt-2 text-4xl font-heading font-bold">
                                    {!isLoading && !isError ? formatCurrency(totalRaisedCents) : "$0"}
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    raised toward {formatCurrency(donationGoalCents)}
                                </p>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Progress value={!isLoading && !isError ? progressValue : 12} className="h-3 bg-white/10" />
                            <div className="flex items-center justify-between text-xs text-muted-foreground">
                                <span>{!isLoading && !isError ? `${progressValue}% funded` : "Live total loads from Hack Club Bank"}</span>
                                <span>{formatCurrency(donationGoalCents)}</span>
                            </div>
                        </div>

                        <div className="rounded-xl border border-white/10 bg-black/20 p-4 space-y-4">
                            {isLoading && (
                                <div className="flex items-center justify-center gap-2 py-6 text-muted-foreground">
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    Loading donations
                                </div>
                            )}

                            {isError && (
                                <div className="space-y-3 text-center py-4">
                                    <p className="text-sm text-muted-foreground">Donations could not be loaded.</p>
                                    <Button type="button" variant="secondary" onClick={() => refetch()}>
                                        Try again
                                    </Button>
                                </div>
                            )}

                            {!isLoading && !isError && (
                                <>
                                    <div className="flex items-center justify-between gap-4">
                                        <h4 className="font-heading font-semibold">Top donors</h4>
                                        <span className="text-xs text-muted-foreground">
                                            Page {donorPage + 1} of {totalDonorPages}
                                        </span>
                                    </div>

                                    {visibleDonors.length > 0 ? (
                                        <div className="space-y-3">
                                            {visibleDonors.map((donation, index) => (
                                                <div
                                                    key={donation.id}
                                                    className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 p-3"
                                                >
                                                    <div className="w-8 text-sm font-heading text-primary-glow">
                                                        #{donorPage * donorsPerPage + index + 1}
                                                    </div>
                                                    {donation.avatar && !donation.anonymous ? (
                                                        <img
                                                            src={donation.avatar}
                                                            alt=""
                                                            className="h-10 w-10 rounded-full border border-white/10"
                                                        />
                                                    ) : (
                                                        <div className="h-10 w-10 rounded-full border border-white/10 bg-accent/15" />
                                                    )}
                                                    <div className="min-w-0 flex-1">
                                                        <div className="truncate font-medium">{donation.donorName}</div>
                                                        <div className="text-xs text-muted-foreground">Latest donation {formatDate(donation.latestDate)}</div>
                                                    </div>
                                                    <div className="font-heading font-bold text-accent">
                                                        {formatCurrency(donation.amount_cents)}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="py-6 text-center text-sm text-muted-foreground">
                                            No deposited donations yet.
                                        </p>
                                    )}

                                    <div className="flex items-center justify-between gap-3">
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="sm"
                                            disabled={donorPage === 0}
                                            onClick={() => setDonorPage((page) => Math.max(0, page - 1))}
                                        >
                                            <ArrowLeft className="w-4 h-4 mr-2" />
                                            Previous
                                        </Button>
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="sm"
                                            disabled={donorPage >= totalDonorPages - 1}
                                            onClick={() => setDonorPage((page) => Math.min(totalDonorPages - 1, page + 1))}
                                        >
                                            Next
                                            <ArrowRight className="w-4 h-4 ml-2" />
                                        </Button>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h4 className="font-heading font-semibold text-center">Where your money goes:</h4>
                        <div className="grid sm:grid-cols-2 gap-4">
                            <div className="flex items-center gap-2 text-sm text-foreground/80">
                                <CheckCircle className="w-4 h-4 text-primary-glow" />
                                Hackathon Prizes & Swag
                            </div>
                            <div className="flex items-center gap-2 text-sm text-foreground/80">
                                <CheckCircle className="w-4 h-4 text-primary-glow" />
                                Event Venue & Food
                            </div>
                            <div className="flex items-center gap-2 text-sm text-foreground/80">
                                <CheckCircle className="w-4 h-4 text-primary-glow" />
                                Workshop Materials
                            </div>
                            <div className="flex items-center gap-2 text-sm text-foreground/80">
                                <CheckCircle className="w-4 h-4 text-primary-glow" />
                                Operational Costs
                            </div>
                        </div>
                    </div>

                    <Button
                        size="lg"
                        className="w-full text-lg font-bold h-14 bg-primary hover:bg-primary/90"
                        onClick={() => window.open('https://hcb.hackclub.com/donations/start/youthhackkc', '_blank')}
                    >
                        Donate via Hack Club Bank
                    </Button>

                    <p className="text-xs text-center text-muted-foreground">
                        You will be redirected to our secure donation page designated by Hack Club Bank.
                    </p>
                </CardContent>
            </Card>
        </div>
    );
};

export default Donate;
