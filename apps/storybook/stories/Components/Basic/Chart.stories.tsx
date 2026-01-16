import type { Meta, StoryObj } from "@storybook/react-vite"
import React from "react"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  ChartConfig,
} from "@c4/reactui/components/ui/chart"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Line,
  LineChart,
  Pie,
  PieChart,
  Radar,
  RadarChart,
  RadialBar,
  RadialBarChart,
  ComposedChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  CartesianGrid,
  XAxis,
  YAxis,
  Cell,
  Legend,
  ResponsiveContainer,
  Label,
} from "recharts"
import { TrendingUp } from "@c4/shad-icons"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@c4/reactui/components/ui/card'

const meta: Meta = {
  title: "Components/Basic/Chart",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
A collection of chart components built on top of Recharts with full theming support and TypeScript types.

## Chart Types

This component showcases 7 different chart types with their maximum features:

1. **Area Chart** - Multi-series area chart with stacked areas
2. **Bar Chart** - Multi-series bar chart with custom colors
3. **Line Chart** - Multi-series line chart with smooth curves
4. **Pie Chart** - Donut chart with custom labels
5. **Radar Chart** - Multi-series radar chart with grid
6. **Radial Bar Chart** - Circular progress chart
7. **Mixed Chart** - Combined bar and line chart

## Learn More

For detailed documentation and more examples, visit the official Shadcn Charts documentation:
[https://ui.shadcn.com/charts](https://ui.shadcn.com/charts)

## Features

- 🎨 Full theme support (light/dark mode)
- 📊 7 different chart types
- 🎯 TypeScript support
- ⚡ Responsive design
- 🎭 Customizable tooltips and legends
- 📱 Mobile-friendly
        `,
      },
    },
  },
  tags: ["autodocs"],
}

export default meta
type Story = StoryObj

/**
 * Area Chart with stacked areas showing desktop, mobile, and tablet traffic over time.
 */
export const AreaChartStacked: Story = {
  render: () => {
    const chartData = [
      { month: "January", desktop: 186, mobile: 80, tablet: 45 },
      { month: "February", desktop: 305, mobile: 200, tablet: 98 },
      { month: "March", desktop: 237, mobile: 120, tablet: 67 },
      { month: "April", desktop: 73, mobile: 190, tablet: 112 },
      { month: "May", desktop: 209, mobile: 130, tablet: 88 },
      { month: "June", desktop: 214, mobile: 140, tablet: 95 },
    ]

    const chartConfig = {
      desktop: {
        label: "Desktop",
        color: "hsl(var(--chart-1))",
      },
      mobile: {
        label: "Mobile",
        color: "hsl(var(--chart-2))",
      },
      tablet: {
        label: "Tablet",
        color: "hsl(var(--chart-3))",
      },
    } satisfies ChartConfig

    return (
      <div className="p-4 max-w-3xl mx-auto">
      <Card className="w-full ">
        <CardHeader>
          <CardTitle>Area Chart - Stacked</CardTitle>
          <CardDescription>
            Showing total visitors for the last 6 months
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig}>
            <AreaChart
              accessibilityLayer
              data={chartData}
              margin={{
                left: 12,
                right: 12,
              }}
            >
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) => value.slice(0, 3)}
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dot" />}
              />
              <Area
                dataKey="mobile"
                type="natural"
                fill="var(--chart-2)"
                fillOpacity={0.4}
                stroke="var(--chart-2)"
                stackId="a"
              />
              <Area
                dataKey="tablet"
                type="natural"
                fill="var(--chart-3)"
                fillOpacity={0.4}
                stroke="var(--chart-3)"
                stackId="a"
              />
              <Area
                dataKey="desktop"
                type="natural"
                fill="var(--chart-1)"
                fillOpacity={0.4}
                stroke="var(--chart-1)"
                stackId="a"
              />
            </AreaChart>
          </ChartContainer>
        </CardContent>
        <CardFooter>
          <div className="flex w-full items-start gap-2 text-sm">
            <div className="grid gap-2">
              <div className="flex items-center gap-2 font-medium leading-none">
                Trending up by 5.2% this month <TrendingUp className="h-4 w-4" />
              </div>
              <div className="flex items-center gap-2 leading-none text-muted-foreground">
                January - June 2024
              </div>
            </div>
          </div>
        </CardFooter>
      </Card>
      </div>
    )
  },
}

/**
 * Bar Chart with multiple series showing different metrics side by side.
 */
export const BarChartMultiple: Story = {
  render: () => {
    const chartData = [
      { month: "January", desktop: 186, mobile: 80 },
      { month: "February", desktop: 305, mobile: 200 },
      { month: "March", desktop: 237, mobile: 120 },
      { month: "April", desktop: 73, mobile: 190 },
      { month: "May", desktop: 209, mobile: 130 },
      { month: "June", desktop: 214, mobile: 140 },
    ]

    const chartConfig = {
      desktop: {
        label: "Desktop",
        color: "hsl(var(--chart-1))",
      },
      mobile: {
        label: "Mobile",
        color: "hsl(var(--chart-2))",
      },
    } satisfies ChartConfig

    return (
      <div className="p-4 max-w-3xl mx-auto">
      <Card className="w-full ">
        <CardHeader>
          <CardTitle>Bar Chart - Multiple</CardTitle>
          <CardDescription>January - June 2024</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig}>
            <BarChart accessibilityLayer data={chartData}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
                tickFormatter={(value) => value.slice(0, 3)}
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dashed" />}
              />
              <Bar dataKey="desktop" fill="var(--chart-1)" radius={4} />
              <Bar dataKey="mobile" fill="var(--chart-2)" radius={4} />
            </BarChart>
          </ChartContainer>
        </CardContent>
        <CardFooter className="flex-col items-start gap-2 text-sm">
          <div className="flex gap-2 font-medium leading-none">
            Trending up by 5.2% this month <TrendingUp className="h-4 w-4" />
          </div>
          <div className="leading-none text-muted-foreground">
            Showing total visitors for the last 6 months
          </div>
        </CardFooter>
      </Card>
      </div>
    )
  },
}

/**
 * Line Chart with multiple lines and smooth curves.
 */
export const LineChartMultiple: Story = {
  render: () => {
    const chartData = [
      { month: "January", desktop: 186, mobile: 80 },
      { month: "February", desktop: 305, mobile: 200 },
      { month: "March", desktop: 237, mobile: 120 },
      { month: "April", desktop: 73, mobile: 190 },
      { month: "May", desktop: 209, mobile: 130 },
      { month: "June", desktop: 214, mobile: 140 },
    ]

    const chartConfig = {
      desktop: {
        label: "Desktop",
        color: "hsl(var(--chart-1))",
      },
      mobile: {
        label: "Mobile",
        color: "hsl(var(--chart-2))",
      },
    } satisfies ChartConfig

    return (
      <div className="p-4 max-w-3xl mx-auto">
      <Card className="w-full ">
        <CardHeader>
          <CardTitle>Line Chart - Multiple</CardTitle>
          <CardDescription>January - June 2024</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig}>
            <LineChart
              accessibilityLayer
              data={chartData}
              margin={{
                left: 12,
                right: 12,
              }}
            >
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) => value.slice(0, 3)}
              />
              <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
              <Line
                dataKey="desktop"
                type="monotone"
                stroke="var(--chart-1)"
                strokeWidth={2}
                dot={{
                  fill: "var(--chart-1)",
                }}
                activeDot={{
                  r: 6,
                }}
              />
              <Line
                dataKey="mobile"
                type="monotone"
                stroke="var(--chart-2)"
                strokeWidth={2}
                dot={{
                  fill: "var(--chart-2)",
                }}
                activeDot={{
                  r: 6,
                }}
              />
            </LineChart>
          </ChartContainer>
        </CardContent>
        <CardFooter>
          <div className="flex w-full items-start gap-2 text-sm">
            <div className="grid gap-2">
              <div className="flex items-center gap-2 font-medium leading-none">
                Trending up by 5.2% this month <TrendingUp className="h-4 w-4" />
              </div>
              <div className="flex items-center gap-2 leading-none text-muted-foreground">
                Showing total visitors for the last 6 months
              </div>
            </div>
          </div>
        </CardFooter>
      </Card>
      </div>
    )
  },
}

/**
 * Pie Chart displayed as a donut chart with custom labels and legend.
 */
export const PieChartDonut: Story = {
  render: () => {
    const chartData = [
      { browser: "chrome", visitors: 275, fill: "var(--color-chrome)" },
      { browser: "safari", visitors: 200, fill: "var(--color-safari)" },
      { browser: "firefox", visitors: 287, fill: "var(--color-firefox)" },
      { browser: "edge", visitors: 173, fill: "var(--color-edge)" },
      { browser: "other", visitors: 190, fill: "var(--color-other)" },
    ]

    const chartConfig = {
      visitors: {
        label: "Visitors",
      },
      chrome: {
        label: "Chrome",
        color: "var(--chart-1)",
      },
      safari: {
        label: "Safari",
        color: "var(--chart-2)",
      },
      firefox: {
        label: "Firefox",
        color: "var(--chart-3)",
      },
      edge: {
        label: "Edge",
        color: "var(--chart-4)",
      },
      other: {
        label: "Other",
        color: "var(--chart-5)",
      },
    } satisfies ChartConfig

    const totalVisitors = React.useMemo(() => {
      return chartData.reduce((acc, curr) => acc + curr.visitors, 0)
    }, [])

    return (
      <div className="p-4 max-w-3xl mx-auto">
      <Card className="flex flex-col w-full ">
        <CardHeader className="items-center pb-0">
          <CardTitle>Pie Chart - Donut with Text</CardTitle>
          <CardDescription>January - June 2024</CardDescription>
        </CardHeader>
        <CardContent className="flex-1 pb-0">
          <ChartContainer
            config={chartConfig}
            className="mx-auto aspect-square max-h-[250px]"
          >
            <PieChart>
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
              />
              <Pie
                data={chartData}
                dataKey="visitors"
                nameKey="browser"
                strokeWidth={5}
              >
                
              </Pie>
            </PieChart>
          </ChartContainer>
        </CardContent>
        <CardFooter className="flex-col gap-2 text-sm">
          <div className="flex items-center gap-2 font-medium leading-none">
            Trending up by 5.2% this month <TrendingUp className="h-4 w-4" />
          </div>
          <div className="leading-none text-muted-foreground">
            Showing total visitors for the last 6 months
          </div>
        </CardFooter>
      </Card>
      </div>
    )
  },
}

/**
 * Radar Chart with multiple data series showing different metrics.
 */
export const RadarChartMultiple: Story = {
  render: () => {
    const chartData = [
      { month: "January", desktop: 186, mobile: 80 },
      { month: "February", desktop: 305, mobile: 200 },
      { month: "March", desktop: 237, mobile: 120 },
      { month: "April", desktop: 73, mobile: 190 },
      { month: "May", desktop: 209, mobile: 130 },
      { month: "June", desktop: 214, mobile: 140 },
    ]

    const chartConfig = {
      desktop: {
        label: "Desktop",
        color: "hsl(var(--chart-1))",
      },
      mobile: {
        label: "Mobile",
        color: "hsl(var(--chart-2))",
      },
    } satisfies ChartConfig

    return (
      <div className="p-4 max-w-3xl mx-auto">
      <Card className="w-full ">
        <CardHeader className="items-center pb-4">
          <CardTitle>Radar Chart - Multiple</CardTitle>
          <CardDescription>
            Showing total visitors for the last 6 months
          </CardDescription>
        </CardHeader>
        <CardContent className="pb-0">
          <ChartContainer
            config={chartConfig}
            className="mx-auto aspect-square max-h-[250px]"
          >
            <RadarChart data={chartData}>
              <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
              <PolarAngleAxis dataKey="month" />
              <PolarGrid />
              <Radar
                dataKey="desktop"
                fill="var(--chart-1)"
                fillOpacity={0.6}
              />
              <Radar
                dataKey="mobile"
                fill="var(--chart-2)"
                fillOpacity={0.6}
              />
            </RadarChart>
          </ChartContainer>
        </CardContent>
        <CardFooter className="flex-col gap-2 pt-4 text-sm">
          <div className="flex items-center gap-2 font-medium leading-none">
            Trending up by 5.2% this month <TrendingUp className="h-4 w-4" />
          </div>
          <div className="flex items-center gap-2 leading-none text-muted-foreground">
            January - June 2024
          </div>
        </CardFooter>
      </Card>
      </div>
    )
  },
}

/**
 * Radial Bar Chart showing circular progress with custom shape.
 */
export const RadialBarChartShape: Story = {
  render: () => {
    const chartData = [
  { browser: "chrome", visitors: 275, fill: "var(--color-chrome)" },
  { browser: "safari", visitors: 200, fill: "var(--color-safari)" },
  { browser: "firefox", visitors: 187, fill: "var(--color-firefox)" },
  { browser: "edge", visitors: 173, fill: "var(--color-edge)" },
  { browser: "other", visitors: 90, fill: "var(--color-other)" },
]
const chartConfig = {
  visitors: {
    label: "Visitors",
  },
  chrome: {
    label: "Chrome",
    color: "var(--chart-1)",
  },
  safari: {
    label: "Safari",
    color: "var(--chart-2)",
  },
  firefox: {
    label: "Firefox",
    color: "var(--chart-3)",
  },
  edge: {
    label: "Edge",
    color: "var(--chart-4)",
  },
  other: {
    label: "Other",
    color: "var(--chart-5)",
  },
} satisfies ChartConfig

    return (
      <div className="p-4 max-w-3xl mx-auto">
      <Card className="flex flex-col w-full ">
        <CardHeader className="items-center pb-0">
          <CardTitle>Radial Chart - Shape</CardTitle>
          <CardDescription>January - June 2024</CardDescription>
        </CardHeader>
        <CardContent className="flex-1 pb-0">
          <figure role="img" aria-label="Radial bar chart showing browser visitor distribution for Chrome, Safari, Firefox, Edge, and Other browsers">
            <ChartContainer
              config={chartConfig}
              className="mx-auto aspect-square max-h-[250px]"
            >
              <RadialBarChart 
                data={chartData} 
                innerRadius={30} 
                outerRadius={110}
                accessibilityLayer
              >
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent hideLabel nameKey="browser" />}
                />
                <RadialBar dataKey="visitors" background />
              </RadialBarChart>
            </ChartContainer>
          </figure>
        </CardContent>
        <CardFooter className="flex-col gap-2 text-sm">
          <div className="flex items-center gap-2 font-medium leading-none">
            Trending up by 5.2% this month <TrendingUp className="h-4 w-4" />
          </div>
          <div className="leading-none text-muted-foreground">
            Showing total visitors for the last 6 months
          </div>
        </CardFooter>
      </Card>
      </div>
    )
  },
}

/**
 * Mixed Chart combining Bar and Line charts in a single visualization.
 */
export const MixedChart: Story = {
  render: () => {
    const chartData = [
      { month: "January", desktop: 186, mobile: 80 },
      { month: "February", desktop: 305, mobile: 200 },
      { month: "March", desktop: 237, mobile: 120 },
      { month: "April", desktop: 73, mobile: 190 },
      { month: "May", desktop: 209, mobile: 130 },
      { month: "June", desktop: 214, mobile: 140 },
    ]

    const chartConfig = {
      desktop: {
        label: "Desktop",
        color: "hsl(var(--chart-1))",
      },
      mobile: {
        label: "Mobile",
        color: "hsl(var(--chart-2))",
      },
    } satisfies ChartConfig

    return (
      <div className="p-4 max-w-3xl mx-auto">
      <Card className="w-full ">
        <CardHeader>
          <CardTitle>Mixed Chart - Bar + Line</CardTitle>
          <CardDescription>January - June 2024</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig}>
            <ComposedChart accessibilityLayer data={chartData}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
                tickFormatter={(value) => value.slice(0, 3)}
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dashed" />}
              />
              <Bar dataKey="desktop" fill="var(--chart-1)" radius={4} />
              <Line
                dataKey="mobile"
                type="monotone"
                stroke="var(--chart-2)"
                strokeWidth={2}
                dot={{
                  fill: "var(--chart-2)",
                }}
              />
            </ComposedChart>
          </ChartContainer>
        </CardContent>
        <CardFooter className="flex-col items-start gap-2 text-sm">
          <div className="flex gap-2 font-medium leading-none">
            Trending up by 5.2% this month <TrendingUp className="h-4 w-4" />
          </div>
          <div className="leading-none text-muted-foreground">
            Showing total visitors for the last 6 months
          </div>
        </CardFooter>
      </Card>
      </div>
    )
  },
}
