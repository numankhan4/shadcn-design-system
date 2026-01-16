import * as React from 'react';
import { Popover, PopoverContent, PopoverTrigger } from '@c4/reactui/components/ui/popover';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@c4/reactui/components/ui/card';
import { Badge } from '@c4/reactui/components/ui/badge';
import { Progress } from '@c4/reactui/components/ui/progress';
import { Button as BaseButton } from '@c4/reactui';
import { XIcon } from '@c4/shad-icons';

// Simple class name utility for self-contained component
function cn(...classes: (string | boolean | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

// Position types for tour steps
export type TourPosition =
  | 'top'
  | 'top-start'
  | 'top-end'
  | 'bottom'
  | 'bottom-start'
  | 'bottom-end'
  | 'left'
  | 'left-start'
  | 'left-end'
  | 'right'
  | 'right-start'
  | 'right-end';

// Tour step interface
export interface TourStep {
  target: string | (() => HTMLElement | null); // CSS selector or function returning element
  title: string;
  description: string;
  position?: TourPosition;
  illustration?: React.ReactNode;
  spotlightPadding?: number;
  disableInteraction?: boolean;
  actions?: {
    skip?: boolean;
    back?: boolean;
    next?: boolean;
    finish?: boolean;
  };
}

// Spotlight overlay component
interface SpotlightProps {
  target: HTMLElement | null;
  padding?: number;
  onClick?: () => void;
}

const Spotlight: React.FC<SpotlightProps> = ({ target, padding = 8, onClick }) => {
  const [rect, setRect] = React.useState<DOMRect | null>(null);

  React.useEffect(() => {
    if (!target) return;

    const updateRect = () => {
      setRect(target.getBoundingClientRect());
    };

    updateRect();
    window.addEventListener('resize', updateRect);
    window.addEventListener('scroll', updateRect, true);

    return () => {
      window.removeEventListener('resize', updateRect);
      window.removeEventListener('scroll', updateRect, true);
    };
  }, [target]);

  if (!rect) return null;

  const top = rect.top - padding;
  const left = rect.left - padding;
  const width = rect.width + padding * 2;
  const height = rect.height + padding * 2;

  return (
    <>
      {/* Dark overlay */}
      <div
        className="fixed inset-0 z-[9998] pointer-events-auto bg-black/50"
        onClick={onClick}
      />
      {/* Cutout using box-shadow trick */}
      <div
        className="fixed z-[9999] pointer-events-none rounded-lg"
        style={{
          left: `${left}px`,
          top: `${top}px`,
          width: `${width}px`,
          height: `${height}px`,
          boxShadow: '0 0 0 9999px rgba(0, 0, 0, 0.5)',
        }}
      />
    </>
  );
};

// Size variant styles
const sizeVariants = {
  sm: "text-s,",
  md: "text-md",
  lg: "text-lg",
} as const;

// Tour popover content component
interface TourContentProps {
  step: TourStep;
  currentStep: number;
  totalSteps: number;
  onNext?: () => void;
  onBack?: () => void;
  onSkip?: () => void;
  onFinish?: () => void;
  size?: keyof typeof sizeVariants;
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
}

const TourContent: React.FC<TourContentProps> = ({
  step,
  currentStep,
  totalSteps,
  onNext,
  onBack,
  onSkip,
  onFinish,
  size = 'md',
  className = "",
  titleClassName="",
  descriptionClassName=""
}) => {
  const actions = step.actions ?? {
    skip: true,
    back: currentStep > 0,
    next: currentStep < totalSteps - 1,
    finish: currentStep === totalSteps - 1,
  };

  return (
    <Card className={cn("w-80 max-w-[90vw] bg-background [box-shadow:var(--shadow-default-md)] border p-0 overflow-hidden rounded-lg m-3", className)}>
      <CardContent className='bg-accent-alt p-0' >
        <div className={cn('flex justify-end pt-2 pr-2', !step.illustration && 'pb-3')}>
          <BaseButton
            variant="ghost"
            size="icon"
            onClick={onSkip}
            className="h-5 w-5 p-1.5 ring-0 rounded-sm"
          >
            <XIcon className='text-muted-foreground h-2 w-2' />
          </BaseButton>
        </div>
        {
          step?.illustration &&
          <div className="px-8 pb-8 pt-3">
            {step.illustration}
          </div>
        }
      </CardContent>
      <CardHeader className="pb-8 bg-background gap-0">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className={cn("text-lg font-medium tracking-tight text-foreground leading-8 mt-4", sizeVariants[size], titleClassName)}>
              {step.title}
            </CardTitle>
            <CardDescription className={cn("mt-4 text-base text-muted-foreground leading-relaxed", sizeVariants[size], descriptionClassName)}>
              {step.description}
            </CardDescription>
          </div>

        </div>
      </CardHeader>
      <CardContent className="pt-0 pb-6 bg-background">
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            <div className="text-sm text-foreground whitespace-nowrap">
              {currentStep + 1} of {totalSteps}
            </div>
          </div>
          <div className="flex gap-2">
            {actions.back && onBack && (
              <BaseButton
                variant="outline"
                size="lg"
                onClick={onBack}
                className="px-6 py-2.5"
              >
                Back
              </BaseButton>
            )}
            {actions.next && onNext && (
              <BaseButton
                size="lg"
                onClick={onNext}
                className="bg-primary px-6 py-2.5 shadow-sm"
              >
                Next
              </BaseButton>
            )}
            {actions.finish && onFinish && (
              <BaseButton
                size="lg"
                onClick={onFinish}
                className="px-6 py-2.5"
              >
                Finish
              </BaseButton>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

// Main Tour component props
export interface TourProProps {
  steps: TourStep[];
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  currentStep?: number;
  onStepChange?: (step: number) => void;
  showSpotlight?: boolean;
  size?: keyof typeof sizeVariants;
  disableInteraction?: boolean;
  onComplete?: () => void;
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
}

export const TourPro = React.forwardRef<HTMLDivElement, TourProProps>((
  {
    steps,
    open = false,
    onOpenChange,
    currentStep: controlledStep,
    onStepChange,
    showSpotlight = true,
    size = 'md',
    disableInteraction = false,
    onComplete,
    className = "",
    titleClassName="",
    descriptionClassName=""
  },
  ref
) => {
  const [internalStep, setInternalStep] = React.useState(0);
  const currentStep = controlledStep ?? internalStep;

  const step = steps[currentStep];
  const [targetElement, setTargetElement] = React.useState<HTMLElement | null>(null);
  const [popoverOpen, setPopoverOpen] = React.useState(false);
  const [highlightRect, setHighlightRect] = React.useState<DOMRect | null>(null);

  // Update highlight rectangle on scroll/resize
  React.useEffect(() => {
    if (!targetElement || !open) return;

    const updateRect = () => {
      setHighlightRect(targetElement.getBoundingClientRect());
    };

    updateRect();
    window.addEventListener('resize', updateRect);
    window.addEventListener('scroll', updateRect, true);

    return () => {
      window.removeEventListener('resize', updateRect);
      window.removeEventListener('scroll', updateRect, true);
    };
  }, [targetElement, open]);

  // Get target element
  React.useEffect(() => {
    if (!open || !step) return;

    const getElement = () => {
      if (typeof step.target === 'function') {
        return step.target();
      } else {
        return document.querySelector<HTMLElement>(step.target);
      }
    };

    const element = getElement();
    setTargetElement(element);

    if (element) {
      // Scroll element into view
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
        inline: 'center'
      });

      // Open popover after a brief delay
      setTimeout(() => setPopoverOpen(true), 300);
    }
  }, [open, currentStep, step]);

  // Sync popover state with tour open state
  React.useEffect(() => {
    if (!open) {
      setPopoverOpen(false);
    }
  }, [open]);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      const nextStep = currentStep + 1;
      if (onStepChange) {
        onStepChange(nextStep);
      } else {
        setInternalStep(nextStep);
      }
      setPopoverOpen(false);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      const prevStep = currentStep - 1;
      if (onStepChange) {
        onStepChange(prevStep);
      } else {
        setInternalStep(prevStep);
      }
      setPopoverOpen(false);
    }
  };

  const handleSkip = () => {
    onOpenChange?.(false);
    setPopoverOpen(false);
    setInternalStep(0);
  };

  const handleFinish = () => {
    onOpenChange?.(false);
    setPopoverOpen(false);
    setInternalStep(0);
    onComplete?.();
  };

  if (!open || !step || !targetElement) {
    return null;
  }

  const shouldDisableInteraction = disableInteraction || step.disableInteraction;

  return (
    <div ref={ref}>
      {/* Spotlight overlay */}
      {showSpotlight && highlightRect && (
        <>
          <Spotlight
            target={targetElement}
            padding={step.spotlightPadding}
            onClick={shouldDisableInteraction ? undefined : handleSkip}
          />
          {/* Highlight border around the target element */}
          {/* <div
            className="fixed z-[9999] pointer-events-none border-2 rounded-sm shadow-lg"
            style={{
              left: highlightRect.left - (step.spotlightPadding || 8),
              top: highlightRect.top - (step.spotlightPadding || 8),
              width: highlightRect.width + (step.spotlightPadding || 8) * 2,
              height: highlightRect.height + (step.spotlightPadding || 8) * 2,
            }}
          /> */}
        </>
      )}

      {/* Tour popover */}
      <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
        <PopoverTrigger asChild>
          <div
            role="button"
            tabIndex={-1}
            aria-hidden="true"
            style={{
              position: 'fixed',
              left: highlightRect?.left || 0,
              top: highlightRect?.top || 0,
              width: highlightRect?.width || 0,
              height: highlightRect?.height || 0,
              zIndex: 9999,
              pointerEvents: 'none',
            }}
          />
        </PopoverTrigger>
        <PopoverContent
          side={step.position?.split('-')[0] as any || 'bottom'}
          align={step.position?.split('-')[1] as any || 'center'}
          className="p-0 border-0 bg-transparent shadow-none z-[9999]"
          sideOffset={8}
        >
          <TourContent
            step={step}
            currentStep={currentStep}
            totalSteps={steps.length}
            onNext={handleNext}
            onBack={handleBack}
            onSkip={handleSkip}
            onFinish={handleFinish}
            size={size}
            className={className}
            titleClassName={titleClassName}
            descriptionClassName={descriptionClassName}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
});

TourPro.displayName = "TourPro";

// ============================================
// SIMPLE TOUR (Non-Directive Announcement)
// ============================================

// Simple Tour Step interface
export interface SimpleTourStep {
  badge?: string;
  title: string;
  description?: string;
  illustration?: React.ReactNode;
  content?: React.ReactNode;
}

// Simple Tour Props
export interface SimpleTourProps {
  steps: SimpleTourStep[];
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  onComplete?: () => void;
  onSnooze?: () => void;
  className?: string;
  nextLabel?: string;
  snoozeLabel?: string;
  finishLabel?: string;
  autoSlide?: boolean;
  autoSlideInterval?: number;
  isPaginationDots?: boolean;
  dotsInline?: boolean; // NEW: Show dots inline with title (true) or below (false)
  nextButtonVariant?: 'default' | 'secondary' | 'outline' | 'ghost' | 'destructive';
  snoozeButtonVariant?: 'default' | 'secondary' | 'outline' | 'ghost' | 'destructive';
  finishButtonVariant?: 'default' | 'secondary' | 'outline' | 'ghost' | 'destructive';
  nextButtonSize?: 'default' | 'sm' | 'lg' | 'icon';
  snoozeButtonSize?: 'default' | 'sm' | 'lg' | 'icon';
  finishButtonSize?: 'default' | 'sm' | 'lg' | 'icon';
  nextButtonClassName?: string;
  snoozeButtonClassName?: string;
  finishButtonClassName?: string;
  isActionButtons?: boolean;
  isShowIllustration?: boolean;
  isProgressBar?: boolean;
  titleClassName?: string;
  descriptionClassName?: string;
  badgeClassName?: string;
  progressClassName?: string;
  cardContentClassName?: string;
  actionButtonsClassName?: string;
}

// Pagination Dots Component
const PaginationDots = ({
  total,
  current,
  onDotClick
}: {
  total: number;
  current: number;
  onDotClick?: (index: number) => void;
}) => {
  return (
    <div className="flex items-center justify-center gap-2">
      {Array.from({ length: total }).map((_, index) => (
        <button
          key={index}
          onClick={() => onDotClick?.(index)}
          className={cn(
            "h-2 w-2 rounded-full transition-all duration-300",
            index === current
              ? "bg-primary"
              : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
          )}
          aria-label={`Go to slide ${index + 1}`}
        />
      ))}
    </div>
  );
};

// Title with Dots Component - flexible layout
interface TitleWithDotsProps {
  title: string;
  showDots: boolean;
  dotsInline?: boolean;
  total: number;
  current: number;
  onDotClick?: (index: number) => void;
  titleClassName?: string;
  description?: string;
  descriptionClassName?: string;
}

const TitleWithDots: React.FC<TitleWithDotsProps> = ({
  title,
  showDots,
  dotsInline = false,
  total,
  current,
  onDotClick,
  titleClassName,
  descriptionClassName,
  description
}) => {
  if (dotsInline) {
    // Show title and dots in flex row
    return (
      <>
        <div className="flex items-start justify-between mb-0">
          <h2 className={cn("text-lg font-medium tracking-tight text-foreground ", titleClassName)}>
            {title}
          </h2>
          <PaginationDots
            total={total}
            current={current}
            onDotClick={onDotClick}
          />
        </div>
        {/* Description */}
        <p className={cn("text-base text-muted-foreground ",descriptionClassName)}>
          {description}
        </p>
      </>
    );
  }

  // Show title, then dots below
  return (
    <div className="">
      <h2 className={cn("text-lg font-medium tracking-tight text-foreground ", titleClassName)}>
        {title}
      </h2>
      {/* Description */}
      <p className={cn("text-base font-medium text-muted-foreground ",descriptionClassName)}>
        {description}
      </p>
      {showDots &&
        <PaginationDots
          total={total}
          current={current}
          onDotClick={onDotClick}
        />
      }
    </div>
  );
};

// Default illustration component with decorative circles
export const DefaultIllustration = () => (
  <div className=" w-full h-64 flex items-center justify-center overflow-hidden ">
    <div className="relative w-full h-full bg-sidebar dark:bg-card ">
      {/* Large circle - left */}
      <div className="absolute -left-11 top-3 w-52 h-52 rounded-full bg-accent" />

      {/* Main circle - center */}
      <div className="[box-shadow:var(--shadow-default-md)] absolute left-[150px] top-35 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full" style={{background:"var(--custom-border-alt)"}} />

      {/* Small circle - top right */}
      <div className="[box-shadow:var(--shadow-default-md)] absolute -right-7 -top-9 w-44 h-44 rounded-full" style={{background:"var(--custom-border-alt)"}} />
    </div>
  </div>
);

// Simple Tour Component (Non-Directive)
export const SimpleTour = React.forwardRef<HTMLDivElement, SimpleTourProps>(
  (
    {
      steps,
      open = false,
      onOpenChange,
      onComplete,
      onSnooze,
      className,
      nextLabel = "Next",
      snoozeLabel = "Snooze",
      finishLabel = "Get Started",
      autoSlide = false,
      autoSlideInterval = 5000,
      isPaginationDots = true,
      dotsInline = false,
      nextButtonVariant = 'default',
      snoozeButtonVariant = 'ghost',
      finishButtonVariant = 'default',
      nextButtonSize = 'lg',
      snoozeButtonSize = 'lg',
      finishButtonSize = 'lg',
      nextButtonClassName,
      snoozeButtonClassName,
      finishButtonClassName,
      isActionButtons = true,
      isShowIllustration = false,
      isProgressBar = false,
      titleClassName="",
      descriptionClassName="",
      badgeClassName="",
      progressClassName="",
      cardContentClassName="",
      actionButtonsClassName=""
    },
    ref
  ) => {
    const [currentSlide, setCurrentSlide] = React.useState(0);
    const isLastSlide = currentSlide === steps.length - 1;
    const currentContent = steps[currentSlide];

    // Reset to first slide when opened
    React.useEffect(() => {
      if (open) {
        setCurrentSlide(0);
      }
    }, [open]);

    // Auto-slide functionality
    React.useEffect(() => {
      if (!open || !autoSlide || isLastSlide) return;

      const timer = setTimeout(() => {
        setCurrentSlide((prev) => Math.min(prev + 1, steps.length - 1));
      }, autoSlideInterval);

      return () => clearTimeout(timer);
    }, [currentSlide, open, autoSlide, autoSlideInterval, isLastSlide, steps.length]);

    const handleNext = () => {
      setCurrentSlide((prev) => prev + 1);
    };

    const handleComplete = () => {
      if (isLastSlide) {
        onComplete?.();
        onOpenChange?.(false);
      }
    }

    const handleSnooze = () => {
      onSnooze?.();
      onOpenChange?.(false);
    };

    const handleDotClick = (index: number) => {
      setCurrentSlide(index);
    };

    if (!open || !currentContent) return null;

    return (
      <>
        {/* Backdrop overlay */}
        <div
          className="fixed inset-0 z-[9998] bg-black/50 animate-in fade-in"
          onClick={handleSnooze}
        />

        {/* Centered Modal */}
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 pointer-events-none">
          <Card
            ref={ref}
            className={cn(
              "w-[400px] bg-background max-w-2xl rounded-lg overflow-hidden shadow-sm pointer-events-auto animate-in zoom-in-95 py-0 m-0 border-t-0",
              className
            )}
          >
            {
              isProgressBar &&
              <Progress className={cn('h-1',progressClassName)} value={((currentSlide + 1) / steps.length) * 100} />
            }
            <CardContent className="p-0">
              {/* Illustration Area */}
              {isShowIllustration &&
                <>
                  {currentContent.illustration ? (
                    <div className='flex items-center justify-center overflow-hidden'>
                      {currentContent.illustration}
                    </div>) :
                    <DefaultIllustration />
                  }
                </>
              }

              {/* Content Area */}
              <div className={cn("p-8 space-y-8",cardContentClassName)}>
                {/* Badge */}
                {currentContent.badge && (
                  // <div className=" ">
                    <Badge
                      variant="secondary"
                      className={cn("flex justify-start bg-accent text-primary-alt px-3 py-1 text-xs font-medium mb-6", badgeClassName)}
                    >
                      {currentContent.badge}
                    </Badge>
                  // </div>
                )}

                {/* Title with optional inline dots */}
                <TitleWithDots
                  title={currentContent.title}
                  showDots={steps.length > 1 && isPaginationDots}
                  dotsInline={dotsInline}
                  total={steps.length}
                  current={currentSlide}
                  onDotClick={handleDotClick}
                  description={currentContent.description}
                  titleClassName={titleClassName}
                  descriptionClassName={descriptionClassName}
                />


                {
                  currentContent.content &&
                  <div >
                    {currentContent.content}
                  </div>
                }
                {/* Action Buttons */}
                {
                  isActionButtons &&
                  <div className={cn("flex items-center justify-between", actionButtonsClassName)}>
                    <BaseButton
                      variant={snoozeButtonVariant}
                      size={snoozeButtonSize}
                      onClick={handleSnooze}
                      className={cn("text-muted-foreground hover:text-foreground", snoozeButtonClassName)}
                    >
                      {snoozeLabel}
                    </BaseButton>


                    {isLastSlide ?
                      <BaseButton
                        variant={finishButtonVariant}
                        size={finishButtonSize}
                        onClick={handleComplete}
                        className={cn("bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2.5", finishButtonClassName)}
                      >
                        {finishLabel}
                      </BaseButton> :
                      <BaseButton
                        variant={nextButtonVariant}
                        size={nextButtonSize}
                        onClick={handleNext}
                        className={cn("bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2.5", nextButtonClassName)}
                      >
                        {nextLabel}
                      </BaseButton>
                    }
                  </div>
                }
              </div>
            </CardContent>
          </Card>
        </div>
      </>
    );
  }
);

SimpleTour.displayName = "SimpleTour";

// ============================================
// USAGE EXAMPLES
// ============================================

// DIRECTIVE TOUR EXAMPLE (with spotlight and element targeting):
// 
// const tourSteps: TourStep[] = [
//   {
//     target: '#welcome-button',
//     title: 'Welcome!',
//     description: 'Click this button to get started',
//     position: 'bottom',
//   },
//   {
//     target: () => document.querySelector('.menu-item'),
//     title: 'Navigation Menu',
//     description: 'Use this menu to navigate around the app',
//     position: 'right',
//     spotlightPadding: 12,
//   },
//   {
//     target: '#settings-icon',
//     title: 'Settings',
//     description: 'Customize your preferences here',
//     position: 'left',
//   },
// ];
//
// function DirectiveTourExample() {
//   const [tourOpen, setTourOpen] = React.useState(false);
//   
//   return (
//     <>
//       <button id="welcome-button">Get Started</button>
//       <div className="menu-item">Menu</div>
//       <button id="settings-icon">Settings</button>
//       
//       <button onClick={() => setTourOpen(true)}>Start Tour</button>
//       
//       <TourPro
//         steps={tourSteps}
//         open={tourOpen}
//         onOpenChange={setTourOpen}
//         showSpotlight={true}
//         onComplete={() => console.log('Tour completed!')}
//       />
//     </>
//   );
// }

// SIMPLE TOUR EXAMPLE (announcement widget / modal):
//
// const announcementSteps: SimpleTourStep[] = [
//   {
//     badge: "New updates, DSM 2.0!",
//     title: "Colors and Typeface have been updated!",
//     description: "We have updated our colors, tokens in foundation update. We have also added a new typeface",
//     illustration: <DefaultIllustration />
//   },
//   {
//     badge: "Enhanced Performance",
//     title: "Faster Load Times!",
//     description: "Experience improved performance with our optimized build process and code splitting.",
//     illustration: <DefaultIllustration />
//   },
//   {
//     badge: "New Features",
//     title: "Powerful New Components",
//     description: "Explore our expanded component library with more variants and customization options.",
//     illustration: <DefaultIllustration />
//   }
// ];
//
// function SimpleTourExample() {
//   const [announcementOpen, setAnnouncementOpen] = React.useState(true);
//
//   return (
//     <>
//       <button onClick={() => setAnnouncementOpen(true)}>
//         Show Announcement
//       </button>
//
//       <SimpleTour
//         steps={announcementSteps}
//         open={announcementOpen}
//         onOpenChange={setAnnouncementOpen}
//         onComplete={() => console.log('Announcement completed!')}
//         onSnooze={() => console.log('Announcement snoozed!')}
//         autoSlide={false}
//       />
//     </>
//   );
// }

