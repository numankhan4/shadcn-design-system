import React from "react";
import type {Meta, StoryObj} from "@storybook/react";
import {Rating, RatingItem} from "../../../components/custom/rating/rating";
import {Star, Annoyed, Frown, Heart, Laugh, Meh, Smile, Flame, Shell} from "@c4/shad-icons";
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "../../../components/ui/tooltip";

// Optional custom shape example (simple circle SVG)
const Circle: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
	<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
		<circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
		<circle cx="12" cy="12" r="10" fill="currentColor" fillOpacity={0.2} />
	</svg>
);

const meta: Meta<typeof Rating> = {
	title: "Components/Custom/Rating",
	component: Rating,
	tags: ["autodocs"],
	parameters: {
		layout: "centered",
		docs: {
			description: {
				component:
					"Accessible rating component supporting stars or sentiment mode, keyboard navigation, hover preview, fractional display and custom shapes.",
			},
		},
	},
	argTypes: {
		value: {control: {type: "number"}, description: "Current rating value (can be fractional)."},
		max: {control: {type: "number"}, description: "Total number of rating items."},
		size: {control: {type: "select"}, options: ["sm", "md", "lg"], description: "Visual size variant."},
		editable: {control: {type: "boolean"}, description: "Enable interactive selection & focus navigation."},
		showValue: {control: {type: "boolean"}, description: "Show numeric value beside items."},
		mode: {control: {type: "select"}, options: ["star", "sentiment"], description: "Fill logic: cumulative (star) or single (sentiment)."},
		label: {control: {type: "text"}, description: "Optional label placed before items."},
		shapeClassEmpty: {control: {type: "text"}, description: "Tailwind classes for empty state icon."},
		shapeClassFilled: {control: {type: "text"}, description: "Tailwind classes for filled state icon."},
		shape: {table: {disable: true}}, // custom React component, not controllable easily in Storybook
		onChange: {table: {disable: true}},
		className: {table: {disable: true}},
		children: {table: {disable: true}},
	},
	args: {
		value: 3.4,
		max: 5,
		size: "md",
		editable: false,
		showValue: true,
		mode: "star",
		label: "Rating",
	},
};

export default meta;
type Story = StoryObj<typeof meta>;

/* -------------------------------------------------------------------------- */
/*                               Playground                                   */
/* -------------------------------------------------------------------------- */
export const Playground: Story = {
	render: (args) => {
		const [val, setVal] = React.useState<number>(args.value ?? 0);
		return (
			<div className="space-y-4 w-[280px]">
				<Rating
					{...args}
					value={val}
					editable
					showValue
					onChange={(next) => setVal(next)}
					label={args.label || "Interactive"}
				/>
				<p className="text-xs text-muted-foreground leading-relaxed">
					Keyboard: Arrow keys move focus, Space/Enter selects, Home/End jump, Delete clears (star mode).
				</p>
			</div>
		);
	},
	args: {
		value: 2.5,
		editable: true,
	},
};

/* -------------------------------------------------------------------------- */
/*                               Sizes                                        */
/* -------------------------------------------------------------------------- */
export const Sizes: Story = {
	render: () => {
		return (
			<div className="flex flex-col gap-4">
				<Rating value={3.2} size="sm" showValue label="Small" />
				<Rating value={3.2} size="md" showValue label="Medium" />
				<Rating value={3.2} size="lg" showValue label="Large" />
			</div>
		);
	},
	args: {},
};

/* -------------------------------------------------------------------------- */
/*                               Editable                                     */
/* -------------------------------------------------------------------------- */
export const Editable: Story = {
	render: () => {
		const [val, setVal] = React.useState(4.1);
		return (
			<Rating
				value={val}
				editable
				showValue
				label="Editable"
				onChange={(v) => setVal(v)}
				shapeClassFilled="text-yellow-400"
			/>
		);
	},
	args: {},
};

/* -------------------------------------------------------------------------- */
/*                             Sentiment Mode                                 */
/* -------------------------------------------------------------------------- */
export const SentimentMode: Story = {
	render: () => {
		const [val, setVal] = React.useState(3);
		return (
			<Rating
				value={val}
				max={5}
				mode="sentiment"
				editable
				label="Sentiment"
				onChange={(v) => setVal(v)}
			/>
		);
	},
	args: {},
};

/* -------------------------------------------------------------------------- */
/*                              Custom Shape                                  */
/* -------------------------------------------------------------------------- */
export const CustomShape: Story = {
	render: () => (
		<div className="flex flex-col gap-6">
			<Rating
				value={4.5}
				showValue
				label="Stars (Default)"
				shapeClassFilled="text-violet-500 fill-violet-500"
			/>
			<Rating
				value={3.75}
				showValue
				label="Circle"
				shape={Circle}
				shapeClassEmpty="text-muted-foreground/30"
				shapeClassFilled="text-emerald-500 fill-emerald-500"
			/>
			<Rating
				value={3.25}
				showValue
				label="Heart"
				shape={Heart}
				shapeClassEmpty={'text-red-200 fill-red-200'}
				shapeClassFilled={'text-red-700 fill-red-700'}
			/>
			<Rating
				value={2.5}
				showValue
				label="Heat"
				shape={Flame}
				shapeClassEmpty={'text-orange-300 fill-orange-200'}
				shapeClassFilled={'text-orange-500 fill-orange-700'}
			/>
			<Rating
				value={2.5}
				showValue
				label="Shell"
				shape={Shell}
				shapeClassEmpty={'text-foreground fill-orange-200'}
				shapeClassFilled={'text-orange-100 fill-orange-700'}
			/>
		</div>
	),
	args: {
        editable: true,
        max: 10
    },
};

/* -------------------------------------------------------------------------- */
/*                             Controlled + UI                                */
/* -------------------------------------------------------------------------- */
export const ControlledWithButtons: Story = {
	render: () => {
		const [val, setVal] = React.useState(2.4);
		return (
			<div className="space-y-3 w-[320px]">
				<Rating value={val} showValue editable onChange={setVal} label="Controlled" />
				<div className="flex flex-wrap gap-2 text-xs">
					{[0, 1, 2, 3, 4, 5].map((n) => (
						<button
							key={n}
							type="button"
							onClick={() => setVal(n)}
							className="px-2 py-1 rounded border bg-secondary hover:bg-secondary/80"
						>
							Set {n}
						</button>
					))}
					<button
						type="button"
						onClick={() => setVal((p) => Math.min(p + 0.25, 5))}
						className="px-2 py-1 rounded border bg-secondary hover:bg-secondary/80"
					>
						+0.25
					</button>
					<button
						type="button"
						onClick={() => setVal((p) => Math.max(p - 0.25, 0))}
						className="px-2 py-1 rounded border bg-secondary hover:bg-secondary/80"
					>
						-0.25
					</button>
				</div>
			</div>
		);
	},
	args: {},
};

/* -------------------------------------------------------------------------- */
/*                             Read Only                                      */
/* -------------------------------------------------------------------------- */
export const ReadOnly: Story = {
	render: () => (
		<Rating value={4.7} label="Read Only" showValue editable={false} />
	),
	args: {},
};

/* -------------------------------------------------------------------------- */
/*                              Custom Items                                  */
/* -------------------------------------------------------------------------- */
export const CustomChildren: Story = {
	render: () => {
		const [val, setVal] = React.useState(0);
		return (
			<Rating value={val} max={5} editable onChange={setVal} label="Custom Items">
				{[...Array(5)].map((_, i) => (
					<RatingItem key={i}>
						<Star />
					</RatingItem>
				))}
			</Rating>
		);
	},
	args: {},
};

/* -------------------------------------------------------------------------- */
/*                             Accessibility                                  */
/* -------------------------------------------------------------------------- */
export const AccessibilityNotes: Story = {
	render: () => (
		<div className="max-w-md space-y-3 text-sm">
			<Rating value={3.6} editable showValue label="A11y Demo" />
			<ul className="list-disc list-inside space-y-1 text-muted-foreground">
				<li>Uses role=\"radiogroup\" + radio items when editable.</li>
				<li>Arrow keys move focus; Home/End jump; Space/Enter select.</li>
				<li>Delete/Backspace clears in star mode.</li>
				<li>Fractional fill is visual only; selection stores integer.</li>
			</ul>
		</div>
	),
	args: {},
};

/* -------------------------------------------------------------------------- */
/*                         Sentiment Icons (Custom Shapes)                    */
/* -------------------------------------------------------------------------- */
export const SentimentIcons: Story = {
	render: () => {
		const [sentimentRating, setSentimentRating] = React.useState(3);
		return (
			<div className="space-y-4">
				<Rating
					value={sentimentRating}
					editable
					mode="sentiment"
					onChange={setSentimentRating}
					shapeClassFilled="fill-none"
					shapeClassEmpty="fill-none"
					label={"Sentiment"}
				>
					<RatingItem shape={Annoyed} />
					<RatingItem shape={Meh} />
					<RatingItem shape={Frown} />
					<RatingItem shape={Laugh} />
					<RatingItem shape={Smile} />
				</Rating>
				<p className="text-xs text-muted-foreground">Selected index: {sentimentRating}</p>
			</div>
		);
	},
	args: {},
};

/* -------------------------------------------------------------------------- */
/*                       Sentiment Icons with Tooltips                        */
/* -------------------------------------------------------------------------- */

export const SentimentIconsWithTooltip: Story = {
	render: () => {
		const [sentimentTooltipRating, setSentimentTooltipRating] = React.useState(2);
		return (
			<TooltipProvider delayDuration={0}>
				<div className="space-y-4">
					<Rating
						value={sentimentTooltipRating}
						editable
						mode="sentiment"
						onChange={setSentimentTooltipRating}
						shapeClassFilled="fill-none"
						shapeClassEmpty="fill-none"
						label={"Sentiment (Tooltip)"}
					>
						<Tooltip>
							<TooltipTrigger asChild>
								<RatingItem shape={Annoyed} />
							</TooltipTrigger>
							<TooltipContent>Annoyed</TooltipContent>
						</Tooltip>
						<Tooltip>
							<TooltipTrigger asChild>
								<RatingItem shape={Meh} />
							</TooltipTrigger>
							<TooltipContent>Meh</TooltipContent>
						</Tooltip>
						<Tooltip>
							<TooltipTrigger asChild>
								<RatingItem shape={Frown} />
							</TooltipTrigger>
							<TooltipContent>Frown</TooltipContent>
						</Tooltip>
						<Tooltip>
							<TooltipTrigger asChild>
								<RatingItem shape={Laugh} />
							</TooltipTrigger>
							<TooltipContent>Laugh</TooltipContent>
						</Tooltip>
						<Tooltip>
							<TooltipTrigger asChild>
								<RatingItem shape={Smile} />
							</TooltipTrigger>
							<TooltipContent>Smile</TooltipContent>
						</Tooltip>
					</Rating>
					<p className="text-xs text-muted-foreground">Selected index: {sentimentTooltipRating}</p>
				</div>
			</TooltipProvider>
		);
	},
	args: {},
};


