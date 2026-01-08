import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from '@c4/reactui/components/ui/Button';
import { Textarea } from '@c4/reactui/components/ui/textarea';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@c4/reactui/components/ui/popover";
import {
    Smile,
    Frown,
    Meh,
    CircleCheckIcon,
    Angry,
} from "@c4/shad-icons";
import { cn } from '@c4/reactui/lib/utils';
import { RatingPro, RatingItemPro } from "../../../components/variants/rating/rating-pro";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const meta: Meta = {
    title: "Components/Custom/FeedbackButton",
    parameters: {
        layout: "centered",
        docs: {
            description: {
                component:
                    "Feedback components for collecting user input with emoji ratings and comments. Supports various styles and interaction patterns.",
            },
        },
    },
    tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

export const FeedbackWidgetOne: Story = {
    render: () => {
        const [isOpen, setIsOpen] = React.useState<boolean>(false);
        const [rating, setRating] = React.useState<number | null>(null);
        const [feedback, setFeedback] = React.useState("");
        const handleSubmit = () => {
            console.log("Feedback submitted:", { rating, feedback });
            setIsOpen(false);
        }
        const togglePopover = () => {
            setIsOpen(prev => !prev);
        }

        return (
            <div>
                <Popover open={isOpen} onOpenChange={togglePopover}>
                    <PopoverTrigger asChild>
                        <Button className="cursor-pointer" variant="outline">Feedback</Button>
                    </PopoverTrigger>
                    <PopoverContent className="min-w-[352px] p-0 rounded-md overflow-hidden">
                        <div className="flex flex-col  items-start">
                            <div className="p-4 w-full">
                                <Textarea onChange={(e) => setFeedback(e?.target?.value)} className="w-full h-32" placeholder="Your feedback..." />
                            </div>
                            <div className="flex justify-between border-muted/60 w-full items-center px-4 py-3 bg-accent-alt">
                                <RatingPro
                                    className="flex gap-5"
                                    value={rating ?? 0}
                                    editable
                                    size="md"
                                    mode="sentiment"
                                    shapeClassFilled="text-primary dark:text-opacity-neutral-99 fill-accent"
                                    shapeClassEmpty="text-muted-foreground"
                                    onChange={(value) => setRating(value)}
                                    isShapedItem
                                    itemPadding="p-1"
                                >
                                    <RatingItemPro shape={Angry} />
                                    <RatingItemPro shape={Frown} />
                                    <RatingItemPro shape={Meh} />
                                    <RatingItemPro shape={Smile} />
                                </RatingPro>
                                <Button size={"sm"} className="cursor-pointer" onClick={handleSubmit}>Send</Button>
                            </div>

                        </div>
                    </PopoverContent>
                </Popover>
            </div>
        );
    },
    parameters: {
        docs: {
            source: {
                code: `'use client'
import React from "react";
import { Button, Textarea, RatingPro, RatingItemPro } from "@c4/reactui";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@c4/reactui";
import {
    Smile,
    Frown,
    Meh,
    Angry,
} from "@c4/shad-icons";

const FeedbackWidgetOne: React.FC = () => {
    const [isOpen, setIsOpen] = React.useState<boolean>(false);
    const [rating, setRating] = React.useState<number | null>(null);
    const [feedback, setFeedback] = React.useState("");
    const handleSubmit = () => {
        console.log("Feedback submitted:", { rating, feedback });
        setIsOpen(false);
    }
    const togglePopover = () => {
        setIsOpen(prev => !prev);
    }

    return (
        <div>
            <Popover open={isOpen} onOpenChange={togglePopover}>
                <PopoverTrigger asChild>
                    <Button className="cursor-pointer" variant="outline">Feedback</Button>
                </PopoverTrigger>
                <PopoverContent className="min-w-[352px] p-0 rounded-md overflow-hidden">
                    <div className="flex flex-col items-start">
                        <div className="p-4 w-full">
                            <Textarea onChange={(e) => setFeedback(e?.target?.value)} className="w-full h-32" placeholder="Your feedback..." />
                        </div>
                        <div className="flex justify-between border-muted/60 w-full items-center px-4 py-3 bg-accent-alt">
                            <RatingPro
                                className="flex gap-5"
                                value={rating ?? 0}
                                editable
                                size="md"
                                mode="sentiment"
                                shapeClassFilled="text-primary dark:text-opacity-neutral-99 fill-accent"
                                shapeClassEmpty="text-muted-foreground"
                                onChange={(value) => setRating(value)}
                                isShapedItem
                            >
                                <RatingItemPro shape={Angry} />
                                <RatingItemPro shape={Frown} />
                                <RatingItemPro shape={Meh} />
                                <RatingItemPro shape={Smile} />
                            </RatingPro>
                            <Button size={"sm"} className="cursor-pointer" onClick={handleSubmit}>Send</Button>
                        </div>
                    </div>
                </PopoverContent>
            </Popover>
        </div>
    );
}`
            }
        }
    }
};


// Reusable Rating Component for Feedback
const FeedbackRating: React.FC<{
    value: number;
    editable: boolean;
    onChange?: (value: number) => void;
    label?: string;
    className?: string;
    selectedClassName?: string;
    itemPadding?: string;
}> = ({
    value,
    editable,
    onChange,
    label = "Was this helpful?",
    className = "flex justify-center gap-3 px-4",
    selectedClassName,
    itemPadding
}) => (
        <RatingPro
            label={label}
            className={className}
            value={value}
            editable={editable}
            size="md"
            mode="sentiment"
            shapeClassFilled="text-primary dark:text-opacity-neutral-99 fill-accent"
            shapeClassEmpty="text-muted-foreground"
            onChange={onChange}
            isShapedItem
            selectedClassName={selectedClassName}
            itemPadding={itemPadding}
        >
            <RatingItemPro shape={Angry} />
            <RatingItemPro shape={Frown} />
            <RatingItemPro shape={Meh} />
            <RatingItemPro shape={Smile} />
        </RatingPro>
    );

export const FeedbackWidgetTwo: Story = {
    render: () => {
        const [rating, setRating] = React.useState<number | null>(null);
        const [isSubmitted, setIsSubmitted] = React.useState<boolean>(false);
        const [isOpen, setIsOpen] = React.useState(false);
        const [feedback, setFeedback] = React.useState("");

        const handleSubmit = () => {
            console.log("Feedback submitted:", { rating, feedback });
            setIsSubmitted(true);
            setIsOpen(false);
        };

        const handleRatingChange = (value: number): void => {
            if (rating === value && isOpen) {
                setIsOpen(false);
                setRating(null);
            } else {
                setRating(value);
                setIsOpen(true);
            }
        };

        const handleFeedbackChange = (e: React.ChangeEvent<HTMLTextAreaElement>): void => {
            setFeedback(e.target.value);
        };

        if (isSubmitted) {
            return (
                <div className="min-w-[352px] border rounded-md transition-all overflow-hidden duration-300 ease-in-out bg-card">
                    <FeedbackRating
                        value={rating ?? 0}
                        editable={false}
                        className="flex justify-center gap-3 px-4 pt-4"
                    />
                    <div className="flex items-center justify-center flex-col h-[200px] w-full bg-card">
                        <div className="flex items-center justify-center bg-green-600/10 w-10 h-10 p-0 m-0 rounded-full mb-4 animate-in zoom-in duration-300">
                            <CircleCheckIcon className="w-5 h-5 text-green-700" />
                        </div>
                        <div className="text-center text-sm text-muted-foreground font-normal">
                            Your feedback has been received!
                            <br />
                            Thank you for your help.
                        </div>
                    </div>
                </div>
            );
        }

        return (
            <div className="min-w-[352px] border rounded-md bg-card overflow-hidden">
                <FeedbackRating
                    value={rating ?? 0}
                    editable
                    onChange={handleRatingChange}
                    className="flex justify-center gap-3 px-4 py-3"
                    selectedClassName="bg-accent rounded-lg"
                    itemPadding="p-1"
                />
                <div
                    className={cn(
                        "flex flex-col items-start overflow-hidden transition-all duration-300 ease-in-out",
                        isOpen ? "max-h-[500px] opacity-100" : "max-h-0 h-0 opacity-0"
                    )}
                >
                    <div className="pb-4 px-4 pt-1 w-full">
                        <Textarea
                            value={feedback}
                            onChange={handleFeedbackChange}
                            className="w-full h-32"
                            placeholder="Your feedback..."
                            aria-label="Feedback text"
                        />
                    </div>
                    <div className="flex justify-end w-full items-center border-muted/60 px-4 py-3 bg-accent-alt">
                        <Button
                            className="cursor-pointer"
                            size="sm"
                            onClick={handleSubmit}
                            disabled={!feedback.trim()}
                        >
                            Send
                        </Button>
                    </div>
                </div>
            </div>
        );
    },
    parameters: {
        docs: {
            source: {
                code: `'use client'
import React from "react";
import { Button, Textarea, RatingPro, RatingItemPro } from "@c4/reactui";
import {
    Smile,
    Frown,
    Meh,
    CircleCheckIcon,
    Angry,
} from "@c4/shad-icons";
// import { cn } from "../../../utils/cn"; if exist in your project otherwise use the function below
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merges Tailwind class names, resolving any conflicts.
 *
 * @param inputs - An array of class names to merge.
 * @returns A string of merged and optimized class names.
 */
function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

// Reusable Rating Component for Feedback
const FeedbackRating: React.FC<{
    value: number;
    editable: boolean;
    onChange?: (value: number) => void;
    label?: string;
    className?: string;
    selectedClassName?: string;
    itemPadding?: string;
}> = ({ 
    value, 
    editable, 
    onChange, 
    label = "Was this helpful?",
    className = "flex justify-center gap-3 px-4",
    selectedClassName,
    itemPadding
}) => (
    <RatingPro
        label={label}
        className={className}
        value={value}
        editable={editable}
        size="md"
        mode="sentiment"
        shapeClassFilled="text-primary dark:text-opacity-neutral-99 fill-accent"
        shapeClassEmpty="text-muted-foreground"
        onChange={onChange}
        isShapedItem
        selectedClassName={selectedClassName}
        itemPadding={itemPadding}
    >
        <RatingItemPro shape={Angry} />
        <RatingItemPro shape={Frown} />
        <RatingItemPro shape={Meh} />
        <RatingItemPro shape={Smile} />
    </RatingPro>
);

const FeedbackWidgetTwo: React.FC = () => {
    const [rating, setRating] = React.useState<number | null>(null);
    const [isSubmitted, setIsSubmitted] = React.useState<boolean>(false);
    const [isOpen, setIsOpen] = React.useState(false);
    const [feedback, setFeedback] = React.useState("");
    
    const handleSubmit = () => {
        console.log("Feedback submitted:", { rating, feedback });
        setIsSubmitted(true);
        setIsOpen(false);
    };

    const handleRatingChange = (value: number): void => {
        if (rating === value && isOpen) {
            setIsOpen(false);
            setRating(null);
        } else {
            setRating(value);
            setIsOpen(true);
        }
    };

    const handleFeedbackChange = (e: React.ChangeEvent<HTMLTextAreaElement>): void => {
        setFeedback(e.target.value);
    };

    if (isSubmitted) {
        return (
            <div className="min-w-[352px] border rounded-md overflow-hidden transition-all duration-300 ease-in-out bg-card">
                <FeedbackRating
                    value={rating ?? 0}
                    editable={false}
                    className="flex justify-center gap-3 px-4 pt-4"
                />
                <div className="flex items-center justify-center flex-col h-[200px] w-full bg-card">
                    <div className="flex items-center justify-center bg-green-600/10 w-10 h-10 p-0 m-0 rounded-full mb-4 animate-in zoom-in duration-300">
                        <CircleCheckIcon className="w-5 h-5 text-green-700" />
                    </div>
                    <div className="text-center text-sm text-muted-foreground font-normal">
                        Your feedback has been received!
                        <br />
                        Thank you for your help.
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-w-[352px] border rounded-md bg-card overflow-hidden">
            <FeedbackRating
                value={rating ?? 0}
                editable
                onChange={handleRatingChange}
                className="flex justify-center gap-3 px-4 py-3"
                selectedClassName="bg-accent rounded-lg"
                itemPadding="p-2"
            />
            <div
                className={cn(
                    "flex flex-col items-start overflow-hidden transition-all duration-300 ease-in-out",
                    isOpen ? "max-h-[500px] opacity-100" : "max-h-0 h-0 opacity-0"
                )}
            >
                <div className="pb-4 px-4 pt-1 w-full">
                    <Textarea
                        value={feedback}
                        onChange={handleFeedbackChange}
                        className="w-full h-32"
                        placeholder="Your feedback..."
                        aria-label="Feedback text"
                    />
                </div>
                <div className="flex justify-end w-full items-center border-muted/60 px-4 py-3 bg-accent-alt">
                    <Button
                        className="cursor-pointer"
                        size="sm"
                        onClick={handleSubmit}
                        disabled={!feedback.trim()}
                    >
                        Send
                    </Button>
                </div>
            </div>
        </div>
    );
}`
            },
        }
    }
}

// Feedback form schema using Zod
const feedbackSchema = z.object({
    rating: z.number().min(1, "Please select a rating"),
    feedback: z.string().min(10, "Feedback must be at least 10 characters").max(500, "Feedback must not exceed 500 characters"),
});

type FeedbackFormData = z.infer<typeof feedbackSchema>;

export const FeedbackWithReactHookForm: Story = {
    render: () => {
        const [isOpen, setIsOpen] = React.useState<boolean>(false);
        const [isSubmitted, setIsSubmitted] = React.useState<boolean>(false);

        const {
            register,
            handleSubmit,
            setValue,
            watch,
            formState: { errors, isSubmitting },
            reset,
        } = useForm<FeedbackFormData>({
            resolver: zodResolver(feedbackSchema),
            defaultValues: {
                rating: 0,
                feedback: "",
            },
        });

        const ratingValue = watch("rating");

        const onSubmit = async (data: FeedbackFormData) => {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));
            console.log("Feedback submitted:", data);
            setIsSubmitted(true);
            setTimeout(() => {
                setIsOpen(false);
                setIsSubmitted(false);
                reset();
            }, 2000);
        };

        const togglePopover = (open: boolean) => {
            setIsOpen(open);
            if (!open && !isSubmitted) {
                reset();
            }
        };

        return (
            <div>
                <Popover open={isOpen} onOpenChange={togglePopover}>
                    <PopoverTrigger asChild>
                        <Button className="cursor-pointer" variant="outline">
                            Feedback
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="min-w-[352px] p-0 rounded-lg overflow-hidden">
                        {isSubmitted ? (
                            <div className="flex items-center justify-center flex-col h-72 w-full p-6">
                                <div className="flex items-center justify-center bg-green-600/10 w-10 h-10 rounded-full mb-4 animate-in zoom-in duration-300">
                                    <CircleCheckIcon className="w-5 h-5 text-green-700" />
                                </div>
                                <p className="text-center text-sm font-medium mb-1">
                                    Thank you for your feedback!
                                </p>
                                <p className="text-center text-xs text-muted-foreground">
                                    Your response has been recorded.
                                </p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit(onSubmit)}>
                                <div className="flex flex-col items-start">
                                    <div className="p-4 w-full space-y-4">
                                        <div className="space-y-2">
                                            <Textarea
                                                {...register("feedback")}
                                                className="w-full h-32"
                                                placeholder="Your feedback..."
                                            />
                                            <div className="flex justify-between items-center">
                                                {errors.feedback ? (
                                                    <p className="text-xs text-destructive">
                                                        {errors.feedback.message}
                                                    </p>
                                                ) : (
                                                    <p className="text-xs text-muted-foreground">
                                                        {watch("feedback")?.length || 0}/500 characters
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Footer */}
                                    <div className="flex justify-between w-full items-center border-t px-4 py-3 bg-accent-alt">
                                        <div className="space-y-2">
                                            <RatingPro
                                                className="flex gap-4 justify-center"
                                                value={ratingValue}
                                                editable
                                                mode="sentiment"
                                                shapeClassFilled="text-primary dark:text-opacity-neutral-99 fill-accent"
                                                shapeClassEmpty="text-muted-foreground"
                                                isShapedItem
                                                onChange={(value) => setValue("rating", value, { shouldValidate: true })}
                                            >
                                                <RatingItemPro shape={Angry} />
                                                <RatingItemPro shape={Frown} />
                                                <RatingItemPro shape={Meh} />
                                                <RatingItemPro shape={Smile} />
                                            </RatingPro>
                                            {errors.rating && (
                                                <p className="text-xs text-destructive text-center">
                                                    {errors.rating.message}
                                                </p>
                                            )}
                                        </div>
                                        <Button
                                            type="submit"
                                            size="sm"
                                            disabled={isSubmitting}
                                            className="cursor-pointer"
                                        >
                                            {isSubmitting ? "Submitting..." : "Submit"}
                                        </Button>
                                    </div>
                                </div>
                            </form>
                        )}
                    </PopoverContent>
                </Popover>
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: "A feedback form using React Hook Form with Zod validation. Features real-time validation, character counting, and success confirmation.",
            },
            source: {
                code: `'use client'
import React from "react";
import { Button, Textarea, RatingPro, RatingItemPro } from "@c4/reactui";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@c4/reactui";
import {
    Smile,
    Frown,
    Meh,
    CircleCheckIcon,
    Angry,
} from "@c4/shad-icons";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

// Feedback form schema using Zod
const feedbackSchema = z.object({
    rating: z.number().min(1, "Please select a rating"),
    feedback: z.string().min(10, "Feedback must be at least 10 characters").max(500, "Feedback must not exceed 500 characters"),
});

type FeedbackFormData = z.infer<typeof feedbackSchema>;

const FeedbackWithReactHookForm: React.FC = () => {
    const [isOpen, setIsOpen] = React.useState<boolean>(false);
    const [isSubmitted, setIsSubmitted] = React.useState<boolean>(false);
    
    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors, isSubmitting },
        reset,
    } = useForm<FeedbackFormData>({
        resolver: zodResolver(feedbackSchema),
        defaultValues: {
            rating: 0,
            feedback: "",
        },
    });

    const ratingValue = watch("rating");

    const onSubmit = async (data: FeedbackFormData) => {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        console.log("Feedback submitted:", data);
        setIsSubmitted(true);
        setTimeout(() => {
            setIsOpen(false);
            setIsSubmitted(false);
            reset();
        }, 2000);
    };

    const togglePopover = (open: boolean) => {
        setIsOpen(open);
        if (!open && !isSubmitted) {
            reset();
        }
    };

    return (
        <div>
            <Popover open={isOpen} onOpenChange={togglePopover}>
                <PopoverTrigger asChild>
                    <Button className="cursor-pointer" variant="outline">
                        Feedback
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="min-w-[352px] p-0 rounded-lg">
                    {isSubmitted ? (
                        <div className="flex items-center justify-center flex-col h-72 w-full p-6">
                            <div className="flex items-center justify-center bg-green-600/10 w-10 h-10 rounded-full mb-4 animate-in zoom-in duration-300">
                                <CircleCheckIcon className="w-5 h-5 text-green-700" />
                            </div>
                            <p className="text-center text-sm font-medium mb-1">
                                Thank you for your feedback!
                            </p>
                            <p className="text-center text-xs text-muted-foreground">
                                Your response has been recorded.
                            </p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit(onSubmit)}>
                            <div className="flex flex-col items-start">
                                <div className="p-4 w-full space-y-4">
                                    <div className="space-y-2">
                                        <Textarea
                                            {...register("feedback")}
                                            className="w-full h-32"
                                            placeholder="Your feedback..."
                                        />
                                        <div className="flex justify-between items-center">
                                            {errors.feedback ? (
                                                <p className="text-xs text-destructive">
                                                    {errors.feedback.message}
                                                </p>
                                            ) : (
                                                <p className="text-xs text-muted-foreground">
                                                    {watch("feedback")?.length || 0}/500 characters
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Footer */}
                                <div className="flex justify-between w-full items-center border-t px-4 py-3 bg-accent-alt">
                                    <div className="space-y-2">
                                        <RatingPro
                                            className="flex gap-4 justify-center"
                                            value={ratingValue}
                                            editable
                                            mode="sentiment"
                                            shapeClassFilled="text-primary dark:text-opacity-neutral-99 fill-accent"
                                            shapeClassEmpty="text-muted-foreground"
                                            isShapedItem
                                            onChange={(value) => setValue("rating", value, { shouldValidate: true })}
                                        >
                                            <RatingItemPro shape={Angry} />
                                            <RatingItemPro shape={Frown} />
                                            <RatingItemPro shape={Meh} />
                                            <RatingItemPro shape={Smile} />
                                        </RatingPro>
                                        {errors.rating && (
                                            <p className="text-xs text-destructive text-center">
                                                {errors.rating.message}
                                            </p>
                                        )}
                                    </div>
                                    <Button
                                        type="submit"
                                        size="sm"
                                        disabled={isSubmitting}
                                        className="cursor-pointer"
                                    >
                                        {isSubmitting ? "Submitting..." : "Submit"}
                                    </Button>
                                </div>
                            </div>
                        </form>
                    )}
                </PopoverContent>
            </Popover>
        </div>
    );
};

export default FeedbackWithReactHookForm;`
            },
        }
    }
};


