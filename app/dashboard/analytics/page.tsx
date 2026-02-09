"use client";

import { useEffect } from "react";
import { BarChart3, Globe, MousePointer, TrendingUp } from "lucide-react";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { useAnalyticsStore } from "@/stores/useAnalyticsStore";

export default function AnalyticsPage() {
    const { overview, fetchOverview, isLoading } = useAnalyticsStore();

    useEffect(() => {
        fetchOverview();
    }, [fetchOverview]);

    const stats = [
        {
            title: "Total Clicks",
            value: overview?.totalClicks?.toLocaleString() || "0",
            icon: MousePointer,
            change: "+12.5%",
            trend: "up",
        },
        {
            title: "Total Links",
            value: overview?.totalUrls?.toString() || "0",
            icon: BarChart3,
            change: "+5",
            trend: "up",
        },
        {
            title: "Countries",
            value: overview?.clicksByCountry?.length.toString() || "0",
            icon: Globe,
            change: "+2",
            trend: "up",
        },
        {
            title: "Referrers",
            value: overview?.clicksByReferer?.length.toString() || "0",
            icon: TrendingUp,
            change: "+8",
            trend: "up",
        },
    ];

    // Simple chart using divs (replace with recharts in production)
    const ChartPlaceholder = () => (
        <div className="h-[200px] flex items-end justify-between gap-2">
            {overview?.clicksByDay?.map((day, i) => (
                <div
                    key={day.date}
                    className="flex-1 bg-primary/20 rounded-t"
                    style={{
                        height: `${(day.clicks / Math.max(...(overview?.clicksByDay?.map((d) => d.clicks) || [1]))) * 100}%`,
                    }}
                />
            ))}
        </div>
    );

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold">Analytics</h1>
                <p className="text-muted-foreground">
                    Track the performance of your links
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
                    <Card key={stat.title}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                {stat.title}
                            </CardTitle>
                            <stat.icon className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {stat.value}
                            </div>
                            <p className="text-xs text-muted-foreground">
                                <span className="text-green-500">
                                    {stat.change}
                                </span>{" "}
                                from last month
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Charts Row */}
            <div className="grid gap-4 md:grid-cols-2">
                {/* Clicks Over Time */}
                <Card>
                    <CardHeader>
                        <CardTitle>Clicks Over Time</CardTitle>
                        <CardDescription>
                            Daily clicks for the past week
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {isLoading ? (
                            <div className="h-[200px] bg-muted animate-pulse rounded" />
                        ) : (
                            <ChartPlaceholder />
                        )}
                        <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                            {overview?.clicksByDay?.map((day) => (
                                <span key={day.date}>
                                    {new Date(day.date).toLocaleDateString(
                                        "en-US",
                                        { weekday: "short" },
                                    )}
                                </span>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Traffic Sources */}
                <Card>
                    <CardHeader>
                        <CardTitle>Traffic Sources</CardTitle>
                        <CardDescription>
                            Where your clicks are coming from
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {isLoading
                            ? Array.from({ length: 5 }).map((_, i) => (
                                  <div key={i} className="space-y-2">
                                      <div className="h-4 bg-muted animate-pulse rounded" />
                                  </div>
                              ))
                            : overview?.clicksByReferer?.map((referer, i) => {
                                  const total = overview.clicksByReferer.reduce(
                                      (sum, r) => sum + r.clicks,
                                      0,
                                  );
                                  const percentage =
                                      total > 0
                                          ? (referer.clicks / total) * 100
                                          : 0;

                                  return (
                                      <div
                                          key={referer.referer}
                                          className="space-y-2"
                                      >
                                          <div className="flex items-center justify-between text-sm">
                                              <span>{referer.referer}</span>
                                              <span className="text-muted-foreground">
                                                  {referer.clicks.toLocaleString()}{" "}
                                                  ({percentage.toFixed(1)}%)
                                              </span>
                                          </div>
                                          <div className="h-2 bg-muted rounded-full overflow-hidden">
                                              <div
                                                  className="h-full bg-primary rounded-full"
                                                  style={{
                                                      width: `${percentage}%`,
                                                  }}
                                              />
                                          </div>
                                      </div>
                                  );
                              })}
                    </CardContent>
                </Card>
            </div>

            {/* Geographic Distribution */}
            <Card>
                <CardHeader>
                    <CardTitle>Geographic Distribution</CardTitle>
                    <CardDescription>
                        Where your audience is located
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {isLoading
                            ? Array.from({ length: 6 }).map((_, i) => (
                                  <div
                                      key={i}
                                      className="flex items-center gap-4"
                                  >
                                      <div className="h-10 w-10 bg-muted animate-pulse rounded-full" />
                                      <div className="space-y-2 flex-1">
                                          <div className="h-4 bg-muted animate-pulse rounded w-3/4" />
                                          <div className="h-3 bg-muted animate-pulse rounded w-1/2" />
                                      </div>
                                  </div>
                              ))
                            : overview?.clicksByCountry?.map((country, i) => {
                                  const total = overview.clicksByCountry.reduce(
                                      (sum, c) => sum + c.clicks,
                                      0,
                                  );
                                  const percentage =
                                      total > 0
                                          ? (country.clicks / total) * 100
                                          : 0;

                                  return (
                                      <div
                                          key={country.country}
                                          className="flex items-center gap-4"
                                      >
                                          <div
                                              className="h-10 w-10 rounded-full flex items-center justify-center text-lg"
                                              style={{
                                                  backgroundColor: `hsl(${i * 30}, 70%, 20%)`,
                                              }}
                                          >
                                              {country.country.charAt(0)}
                                          </div>
                                          <div className="flex-1">
                                              <div className="font-medium">
                                                  {country.country}
                                              </div>
                                              <div className="text-sm text-muted-foreground">
                                                  {country.clicks.toLocaleString()}{" "}
                                                  clicks (
                                                  {percentage.toFixed(1)}%)
                                              </div>
                                          </div>
                                      </div>
                                  );
                              })}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
