import React, { useEffect } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { RatingPro, RatingItemPro } from "../../../../components/variants/rating/rating-pro";
import { Star, Annoyed, Frown, Heart, Laugh, Meh, Smile, Flame, Shell } from "@c4/shad-icons";
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from '@c4/reactui/components/ui/tooltip';

// Optional custom shape example (simple circle SVG)
const Circle: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
	<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
		<circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
		<circle cx="12" cy="12" r="10" fill="currentColor" fillOpacity={0.2} />
	</svg>
);

const meta: Meta<typeof RatingPro> = {
	title: "Components/Variants/Rating Pro",
	component: RatingPro,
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
		value: { control: { type: "number" }, description: "Current rating value (can be fractional)." },
		max: { control: { type: "number" }, description: "Total number of rating items." },
		size: { control: { type: "select" }, options: ["sm", "md", "lg"], description: "Visual size variant." },
		editable: { control: { type: "boolean" }, description: "Enable interactive selection & focus navigation." },
		showValue: { control: { type: "boolean" }, description: "Show numeric value beside items." },
		mode: { control: { type: "select" }, options: ["star", "sentiment"], description: "Fill logic: cumulative (star) or single (sentiment)." },
		label: { control: { type: "text" }, description: "Optional label placed before items." },
		shapeClassEmpty: { control: { type: "text" }, description: "Tailwind classes for empty state icon." },
		shapeClassFilled: { control: { type: "text" }, description: "Tailwind classes for filled state icon." },
		isShapedItem: { control: { type: "boolean" }, description: "Enable rounded background for selected item in sentiment mode." },
		selectedClassName: { control: { type: "text" }, description: "Custom Tailwind classes for selected item background in sentiment mode." },
		itemPadding: { control: { type: "text" }, description: "Tailwind padding classes for items when rounded is enabled." },
		shape: { table: { disable: true } }, // custom React component, not controllable easily in Storybook
		onChange: { table: { disable: true } },
		className: { table: { disable: true } },
		children: { table: { disable: true } },
	},
	args: {
		value: 3.4,
		max: 5,
		size: "md",
		editable: false,
		showValue: true,
		mode: "star",
		label: "Rating",
		isShapedItem: false,
		selectedClassName: undefined,
		itemPadding: "p-2",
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
		useEffect(() => {
			setVal(args.value ?? 0);
		}, [args.value]);
		return (
			<div className="space-y-4 w-[280px]">
				<RatingPro
					{...args}
					value={val}
					onChange={(next) => setVal(next)}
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
	parameters: {
		docs: {
			description: {
				story:
					"Default data table example with sorting, filtering, pagination, column visibility, and row selection.",
			},
			source: {
				code: `'use client'
import React from "react";
import {RatingPro, RatingItemPro, Tooltip, TooltipTrigger, TooltipContent, TooltipProvider} from "@c4/reactui";
const RatingExample: React.FC = () => {
	const [val, setVal] = React.useState<number>(2.5);	
	
	return (
		<div className="space-y-4 w-[280px]">
			<RatingPro	
				value={val}
				editable
				showValue
				label="Rating"
				onChange={(next) => setVal(next)}
			/>
			<p className="text-xs text-muted-foreground leading-relaxed">
				Keyboard: Arrow keys move focus, Space/Enter selects, Home/End jump, Delete clears (star mode).
			</p>
		</div>
	);
};
`,
			},
		},
	},
};

/* -------------------------------------------------------------------------- */
/*                               Sizes                                        */
/* -------------------------------------------------------------------------- */
export const Sizes: Story = {
	render: () => {
		return (
			<div className="flex flex-col gap-4">
				<RatingPro value={3.2} size="sm" showValue label="Small" />
				<RatingPro value={3.2} size="md" showValue label="Medium" />
				<RatingPro value={3.2} size="lg" showValue label="Large" />
			</div>
		);
	},
	args: {},
	parameters: {
		docs: {
			source: {
				code: `'use client'
import {RatingPro} from "@c4/reactui";

const RatingSizes = () => {
	return (
		<div className="flex flex-col gap-4">
			<RatingPro value={3.2} size="sm" showValue label="Small" />
			<RatingPro value={3.2} size="md" showValue label="Medium" />
			<RatingPro value={3.2} size="lg" showValue label="Large" />
		</div>
	);
};

export default RatingSizes;`,
			},
		},
	},
};

/* -------------------------------------------------------------------------- */
/*                               Editable                                     */
/* -------------------------------------------------------------------------- */
export const Editable: Story = {
	render: () => {
		const [val, setVal] = React.useState(4.1);
		return (
			<RatingPro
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
	parameters: {
		docs: {
			source: {
				code: `'use client'
import React from "react";
import {RatingPro} from "@c4/reactui";

const EditableRating: React.FC = () => {
	const [val, setVal] = React.useState<number>(4.1);
	return (
		<RatingPro
			value={val}
			editable
			showValue
			label="Editable"
			onChange={(v) => setVal(v)}
			shapeClassFilled="text-yellow-400"
		/>
	);
};`,
			},
		},
	},
};

/* -------------------------------------------------------------------------- */
/*                             Sentiment Mode                                 */
/* -------------------------------------------------------------------------- */
export const SentimentMode: Story = {
	render: () => {
		const [val, setVal] = React.useState(3);
		return (
			<RatingPro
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
	parameters: {
		docs: {
			source: {
				code: `'use client'
import React from "react";
import {RatingPro} from "@c4/reactui";

const SentimentRating: React.FC = () => {
	const [val, setVal] = React.useState<number>(3);
	return (
		<RatingPro
			value={val}
			max={5}
			mode="sentiment"
			editable
			label="Sentiment"
			onChange={(v) => setVal(v)}
		/>
	);
};`,
			},
		},
	},
};

/* -------------------------------------------------------------------------- */
/*                              Custom Shape                                  */
/* -------------------------------------------------------------------------- */
export const CustomShape: Story = {
	render: () => {
		const [circleVal, setCircleVal] = React.useState(3);
		const [heartVal, setHeartVal] = React.useState(3);
		const [flameVal, setFlameVal] = React.useState(3);
		const [shellVal, setShellVal] = React.useState(3);

		return (
			<div className="flex flex-col gap-6">
				{/* <RatingPro
					value={4.5}
					showValue
					label="Stars (Default)"
					shapeClassFilled="text-violet-500 fill-violet-500"
				/> */}
				<RatingPro
					value={circleVal}
					showValue
					editable
					label="Circle"
					shape={Circle}
					shapeClassEmpty="text-muted-foreground/30"
					shapeClassFilled="text-emerald-500 fill-emerald-500"
					onChange={setCircleVal}
				/>
				<RatingPro
					value={heartVal}
					showValue
					editable
					label="Heart"
					shape={Heart}
					shapeClassEmpty={'text-red-200 fill-red-200'}
					shapeClassFilled={'text-red-700 fill-red-700'}
					onChange={setHeartVal}
				/>
				<RatingPro
					value={flameVal}
					showValue
					editable
					label="Heat"
					shape={Flame}
					shapeClassEmpty={'text-orange-300 fill-orange-200'}
					shapeClassFilled={'text-orange-500 fill-orange-700'}
					onChange={setFlameVal}
				/>
				<RatingPro
					value={shellVal}
					showValue
					editable
					label="Shell"
					shape={Shell}
					shapeClassEmpty={'text-foreground fill-orange-200'}
					shapeClassFilled={'text-orange-100 fill-orange-700'}
					onChange={setShellVal}
				/>
			</div>
		);
	},
	args: {
		editable: true,
		max: 10
	},
	parameters: {
		docs: {
			source: {
				code: `import {RatingPro} from "@c4/reactui";
import {Heart, Flame, Shell} from "@c4/shad-icons";

const Circle: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
	<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
		<circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
		<circle cx="12" cy="12" r="10" fill="currentColor" fillOpacity={0.2} />
	</svg>
);

const CustomShapeRating = () => {
	return (
		<div className="flex flex-col gap-6">
			<RatingPro
				value={4.5}
				showValue
				label="Stars (Default)"
				shapeClassFilled="text-violet-500 fill-violet-500"
			/>
			<RatingPro
				value={3.75}
				showValue
				label="Circle"
				shape={Circle}
				shapeClassEmpty="text-muted-foreground/30"
				shapeClassFilled="text-emerald-500 fill-emerald-500"
			/>
			<RatingPro
				value={3.25}
				showValue
				label="Heart"
				shape={Heart}
				shapeClassEmpty="text-red-200 fill-red-200"
				shapeClassFilled="text-red-700 fill-red-700"
			/>
			<RatingPro
				value={2.5}
				showValue
				label="Heat"
				shape={Flame}
				shapeClassEmpty="text-orange-300 fill-orange-200"
				shapeClassFilled="text-orange-500 fill-orange-700"
			/>
			<RatingPro
				value={2.5}
				showValue
				label="Shell"
				shape={Shell}
				shapeClassEmpty="text-foreground fill-orange-200"
				shapeClassFilled="text-orange-100 fill-orange-700"
			/>
		</div>
	);
};

export default CustomShapeRating;`,
			},
		},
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
				<RatingPro value={val} showValue editable onChange={setVal} label="Controlled" />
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
	parameters: {
		docs: {
			source: {
				code: `'use client'
import React from "react";
import {RatingPro} from "@c4/reactui";

const ControlledRating: React.FC = () => {
	const [val, setVal] = React.useState<number>(2.4);
	return (
		<div className="space-y-3 w-[320px]">
			<RatingPro value={val} showValue editable onChange={setVal} label="Controlled" />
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
};`,
			},
		},
	},
};

/* -------------------------------------------------------------------------- */
/*                             Read Only                                      */
/* -------------------------------------------------------------------------- */
export const ReadOnly: Story = {
	render: () => (
		<RatingPro value={4.7} label="Read Only" showValue editable={false} />
	),
	args: {},
	parameters: {
		docs: {
			source: {
				code: `import {RatingPro} from "@c4/reactui";

const ReadOnlyRating = () => {
	return <RatingPro value={4.7} label="Read Only" showValue editable={false} />;
};

export default ReadOnlyRating;`,
			},
		},
	},
};

/* -------------------------------------------------------------------------- */
/*                              Custom Items                                  */
/* -------------------------------------------------------------------------- */
export const CustomChildren: Story = {
	render: () => {
		const [val, setVal] = React.useState(0);
		return (
			<RatingPro shapeClassFilled="text-transparent fill-primary"
					shapeClassEmpty="text-transparent fill-opacity-primary-30" value={val} max={5} editable onChange={setVal} label="Custom Items">
				{[...Array(5)].map((_, i) => (
					<RatingItemPro strokeWidth={0} key={i} shape={Star} />
				))}
			</RatingPro>
		);
	},
	args: {},
	parameters: {
		docs: {
			source: {
				code: `'use client'
import React from "react";
import {RatingPro, RatingItemPro} from "@c4/reactui";
import {Star} from "@c4/shad-icons";

const CustomRatingItems: React.FC = () => {
	const [val, setVal] = React.useState(0);
	return (
		<RatingPro value={val} max={5} editable onChange={setVal} label="Custom Items">
			{[...Array(5)].map((_, i) => (
				<RatingItemPro key={i} shape={Star} />
			))}
		</RatingPro>
	);
};`,
			},
		},
	},
};

/* -------------------------------------------------------------------------- */
/*                             Accessibility                                  */
/* -------------------------------------------------------------------------- */
export const AccessibilityNotes: Story = {
	render: () => (
		<div className="max-w-md space-y-3 text-sm">
			<RatingPro value={3.6} editable showValue label="A11y Demo" />
			<ul className="list-disc list-inside space-y-1 text-muted-foreground">
				<li>Uses role=\"radiogroup\" + radio items when editable.</li>
				<li>Arrow keys move focus; Home/End jump; Space/Enter select.</li>
				<li>Delete/Backspace clears in star mode.</li>
				<li>Fractional fill is visual only; selection stores integer.</li>
			</ul>
		</div>
	),
	args: {},
	parameters: {
		docs: {
			source: {
				code: `import {RatingPro} from "@c4/reactui";

const AccessibleRating = () => {
	return (
		<div className="max-w-md space-y-3 text-sm">
			<RatingPro value={3.6} editable showValue label="A11y Demo" />
			<ul className="list-disc list-inside space-y-1 text-muted-foreground">
				<li>Uses role="radiogroup" + radio items when editable.</li>
				<li>Arrow keys move focus; Home/End jump; Space/Enter select.</li>
				<li>Delete/Backspace clears in star mode.</li>
				<li>Fractional fill is visual only; selection stores integer.</li>
			</ul>
		</div>
	);
};

export default AccessibleRating;`,
			},
		},
	},
};

/* -------------------------------------------------------------------------- */
/*                         Sentiment Icons (Custom Shapes)                    */
/* -------------------------------------------------------------------------- */
export const SentimentIcons: Story = {
	render: () => {
		const [sentimentRating, setSentimentRating] = React.useState(3);
		return (
			<div className="space-y-4">
				<RatingPro
					value={sentimentRating}
					editable
					mode="sentiment"
					onChange={setSentimentRating}
					// shapeClassFilled="fill-none"
					// shapeClassEmpty="fill-none"
					label={"Sentiment"}
					isShapedItem
					shapeClassFilled="text-primary dark:text-opacity-neutral-99 fill-accent"
					shapeClassEmpty="text-muted-foreground"
				>
					<RatingItemPro shape={Annoyed} />
					<RatingItemPro shape={Meh} />
					<RatingItemPro shape={Frown} />
					<RatingItemPro shape={Laugh} />
					<RatingItemPro shape={Smile} />
				</RatingPro>
				<p className="text-xs text-muted-foreground">Selected index: {sentimentRating}</p>
			</div>
		);
	},
	args: {},
	parameters: {
		docs: {
			source: {
				code: `'use client'
import React from "react";
import {RatingPro, RatingItemPro} from "@c4/reactui";
import {Annoyed, Meh, Frown, Laugh, Smile} from "@c4/shad-icons";

const SentimentRating: React.FC = () => {
	const [sentimentRating, setSentimentRating] = React.useState(3);
	return (
		<div className="space-y-4">
			<RatingPro
				value={sentimentRating}
				editable
				mode="sentiment"
				onChange={setSentimentRating}
				shapeClassFilled="fill-none"
				shapeClassEmpty="fill-none"
				label="Sentiment"
			>
				<RatingItemPro shape={Annoyed} />
				<RatingItemPro shape={Meh} />
				<RatingItemPro shape={Frown} />
				<RatingItemPro shape={Laugh} />
				<RatingItemPro shape={Smile} />
			</RatingPro>
			<p className="text-xs text-muted-foreground">Selected index: {sentimentRating}</p>
		</div>
	);
};`,
			},
		},
	},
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
					<RatingPro
						value={sentimentTooltipRating}
						editable
						mode="sentiment"
						onChange={setSentimentTooltipRating}
						shapeClassFilled="text-primary dark:text-opacity-neutral-99 fill-accent"
						shapeClassEmpty="text-muted-foreground"
						label={"Sentiment (Tooltip)"}
						isShapedItem
					>
						<Tooltip>
							<TooltipTrigger asChild>
								<RatingItemPro shape={Annoyed} />
							</TooltipTrigger>
							<TooltipContent>Annoyed</TooltipContent>
						</Tooltip>
						<Tooltip>
							<TooltipTrigger asChild>
								<RatingItemPro shape={Meh} />
							</TooltipTrigger>
							<TooltipContent>Meh</TooltipContent>
						</Tooltip>
						<Tooltip>
							<TooltipTrigger asChild>
								<RatingItemPro shape={Frown} />
							</TooltipTrigger>
							<TooltipContent>Frown</TooltipContent>
						</Tooltip>
						<Tooltip>
							<TooltipTrigger asChild>
								<RatingItemPro shape={Laugh} />
							</TooltipTrigger>
							<TooltipContent>Laugh</TooltipContent>
						</Tooltip>
						<Tooltip>
							<TooltipTrigger asChild>
								<RatingItemPro shape={Smile} />
							</TooltipTrigger>
							<TooltipContent>Smile</TooltipContent>
						</Tooltip>
					</RatingPro>
					<p className="text-xs text-muted-foreground">Selected index: {sentimentTooltipRating}</p>
				</div>
			</TooltipProvider>
		);
	},
	args: {},
	parameters: {
		docs: {
			source: {
				code: `'use client'
import React from "react";
import {RatingPro, RatingItemPro, Tooltip, TooltipTrigger, TooltipContent, TooltipProvider} from "@c4/reactui";
import {Annoyed, Meh, Frown, Laugh, Smile} from "@c4/shad-icons";

const SentimentRatingWithTooltips: React.FC = () => {
	const [sentimentTooltipRating, setSentimentTooltipRating] = React.useState(2);
	return (
		<TooltipProvider delayDuration={0}>
			<div className="space-y-4">
				<RatingPro
					value={sentimentTooltipRating}
					editable
					mode="sentiment"
					onChange={setSentimentTooltipRating}
					shapeClassFilled="fill-none"
					shapeClassEmpty="fill-none"
					label="Sentiment (Tooltip)"
				>
					<Tooltip>
						<TooltipTrigger asChild>
							<RatingItemPro shape={Annoyed} />
						</TooltipTrigger>
						<TooltipContent>Annoyed</TooltipContent>
					</Tooltip>
					<Tooltip>
						<TooltipTrigger asChild>
							<RatingItemPro shape={Meh} />
						</TooltipTrigger>
						<TooltipContent>Meh</TooltipContent>
					</Tooltip>
					<Tooltip>
						<TooltipTrigger asChild>
							<RatingItemPro shape={Frown} />
						</TooltipTrigger>
						<TooltipContent>Frown</TooltipContent>
					</Tooltip>
					<Tooltip>
						<TooltipTrigger asChild>
							<RatingItemPro shape={Laugh} />
						</TooltipTrigger>
						<TooltipContent>Laugh</TooltipContent>
					</Tooltip>
					<Tooltip>
						<TooltipTrigger asChild>
							<RatingItemPro shape={Smile} />
						</TooltipTrigger>
						<TooltipContent>Smile</TooltipContent>
					</Tooltip>
				</RatingPro>
				<p className="text-xs text-muted-foreground">Selected index: {sentimentTooltipRating}</p>
			</div>
		</TooltipProvider>
	);
};`,
			},
		},
	},
};
