import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Progress } from "@c4/reactui/components/ui/progress";
import { Button } from "@c4/reactui/components/ui/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@c4/reactui/components/ui/card";
import { Label } from "@c4/reactui/components/ui/label";
import { Input } from "@c4/reactui/components/ui/Input";

interface ProgressPlaygroundProps {
  value: number | null;
  max: number;
  size: 'sm' | 'md' | 'lg';
  variant: 'default' | 'success' | 'warning' | 'destructive';
  animated: boolean;
  showLabel: boolean;
  showPercentage: boolean;
  indeterminate: boolean;
  striped: boolean;
  rounded: 'none' | 'sm' | 'md' | 'lg' | 'full';
}

const meta: Meta<ProgressPlaygroundProps> = {
  title: 'Components/Basic/Progress',
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Displays an indicator showing the completion progress of a task, typically displayed as a progress bar. Built on Radix UI Progress primitive with proper ARIA attributes.'
      }
    },
    // Visual testing configuration
    visualTest: {
      disable: false,
      viewport: {
        width: 1280,
        height: 720,
      },
      threshold: 0.01, // Allow 1% visual difference
    },
  },
  tags: ['autodocs'],
  argTypes: {
    value: {
      control: { type: 'range', min: 0, max: 100, step: 1 },
      description: 'Current progress value (null for indeterminate)',
      name: 'Value',
    },
    max: {
      control: { type: 'number', min: 1, max: 1000, step: 1 },
      description: 'Maximum progress value',
      name: 'Max Value',
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Size of the progress bar',
      name: 'Size',
    },
    variant: {
      control: { type: 'select' },
      options: ['default', 'success', 'warning', 'destructive'],
      description: 'Visual style variant of the progress bar',
      name: 'Variant',
    },
    animated: {
      control: 'boolean',
      description: 'Enable smooth animations',
      name: 'Animated',
    },
    showLabel: {
      control: 'boolean',
      description: 'Show label above progress bar',
      name: 'Show Label',
    },
    showPercentage: {
      control: 'boolean',
      description: 'Show percentage text',
      name: 'Show Percentage',
    },
    indeterminate: {
      control: 'boolean',
      description: 'Show indeterminate/loading state',
      name: 'Indeterminate',
    },
    striped: {
      control: 'boolean',
      description: 'Add striped pattern to progress bar',
      name: 'Striped',
    },
    rounded: {
      control: { type: 'select' },
      options: ['none', 'sm', 'md', 'lg', 'full'],
      description: 'Border radius of progress bar',
      name: 'Border Radius',
    },
  },
  args: {
    value: 33,
    max: 100,
    size: 'md',
    variant: 'default',
    animated: true,
    showLabel: true,
    showPercentage: true,
    indeterminate: false,
    striped: false,
    rounded: 'full',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => {
    const [currentValue, setCurrentValue] = React.useState(args.value);

    React.useEffect(() => {
      setCurrentValue(args.indeterminate ? null : args.value);
    }, [args.value, args.indeterminate]);

    const getSizeClasses = () => {
      switch (args.size) {
        case 'sm':
          return 'h-2';
        case 'lg':
          return 'h-4';
        default:
          return 'h-3';
      }
    };

    const getVariantStyles = () => {
      switch (args.variant) {
        case 'success':
          return {
            backgroundColor: 'rgb(34 197 94 / 0.2)', // green-500/20
            color: 'rgb(34 197 94)', // green-500
          };
        case 'warning':
          return {
            backgroundColor: 'rgb(234 179 8 / 0.2)', // yellow-500/20
            color: 'rgb(234 179 8)', // yellow-500
          };
        case 'destructive':
          return {
            backgroundColor: 'rgb(239 68 68 / 0.2)', // red-500/20
            color: 'rgb(239 68 68)', // red-500
          };
        default:
          return {
            backgroundColor: 'var(--opacity-primary-20)', // blue-500/20 (primary)
            color: 'var(--primary-alt)', // blue-500 (primary-alt)
          };
      }
    };

    const getRoundedClasses = () => {
      switch (args.rounded) {
        case 'none':
          return 'rounded-none';
        case 'sm':
          return 'rounded-sm';
        case 'md':
          return 'rounded-md';
        case 'lg':
          return 'rounded-lg';
        default:
          return 'rounded-full';
      }
    };

    const getIndicatorClasses = () => {
      let classes = 'h-full w-full flex-1 transition-all';
      
      if (!args.animated) {
        classes += ' transition-none';
      }
      
      if (args.striped) {
        classes += ' bg-gradient-to-r from-transparent via-white/20 to-transparent bg-[length:20px_20px] animate-[stripe_1s_linear_infinite]';
      }
      
      if (args.indeterminate) {
        classes += ' animate-pulse bg-gradient-to-r from-transparent via-current to-transparent';
      }
      
      return classes;
    };

    const percentage = args.indeterminate ? 0 : Math.round(((currentValue || 0) / args.max) * 100);
    const displayValue = args.indeterminate ? null : currentValue;
    const variantStyles = getVariantStyles();

    return (
      <div className="w-96 space-y-4">
        {args.showLabel && (
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium">
              {args.indeterminate ? 'Loading...' : 'Progress'}
            </Label>
            {args.showPercentage && (
              <span className="text-xs text-muted-foreground">
                {args.indeterminate ? '...' : `${percentage}%`}
              </span>
            )}
          </div>
        )}
        
        <div
          className={`
            w-full relative overflow-hidden
            ${getSizeClasses()}
            ${getRoundedClasses()}
          `}
          style={variantStyles}
        >
          <div
            className={getIndicatorClasses()}
            style={{
              transform: `translateX(-${100 - (percentage)}%)`,
              backgroundColor: variantStyles.color || 'hsl(var(--primary-alt))',
            }}
          />
        </div>

        <div className="text-xs text-muted-foreground space-y-1">
          <p>Value: {displayValue ?? 'indeterminate'} / {args.max}</p>
          <p>Percentage: {args.indeterminate ? 'Unknown' : `${percentage}%`}</p>
          <p>State: {args.indeterminate ? 'Loading' : displayValue === args.max ? 'Complete' : 'In Progress'}</p>
        </div>
      </div>
    );
  },
};

// Default progress
export const Default: Story = {
  render: () => <Progress value={33} aria-label="Progress: 33%" className="w-80 bg-opacity-primary-20" />,
  parameters: {
    docs: {
      description: {
        story: 'The default progress bar showing 33% completion.'
      }
    }
  }
};

// Progress with different values
export const DifferentValues: Story = {
  render: () => (
    <div className="w-80 space-y-4">
      <div className="space-y-2">
        <Label>Starting (10%)</Label>
        <Progress value={10} aria-label="Progress: 10%" className="bg-opacity-primary-20" />
      </div>
      <div className="space-y-2">
        <Label>In Progress (45%)</Label>
        <Progress value={45} aria-label="Progress: 45%" className="bg-opacity-primary-20" />
      </div>
      <div className="space-y-2">
        <Label>Almost Done (80%)</Label>
        <Progress value={80} aria-label="Progress: 80%" className="bg-opacity-primary-20" />
      </div>
      <div className="space-y-2">
        <Label>Complete (100%)</Label>
        <Progress value={100} aria-label="Progress: 100%" className="bg-opacity-primary-20" />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Progress bars with different completion values showing various stages.'
      }
    }
  }
};

// File upload progress
export const FileUploadProgress: Story = {
  render: () => {
    const [uploadProgress, setUploadProgress] = React.useState(0);
    const [isUploading, setIsUploading] = React.useState(false);
    const [uploadSpeed, setUploadSpeed] = React.useState(0);

    const simulateUpload = () => {
      setIsUploading(true);
      setUploadProgress(0);
      
      const interval = setInterval(() => {
        setUploadProgress(prev => {
          const newProgress = prev + Math.random() * 15;
          setUploadSpeed(Math.random() * 5 + 1); // 1-6 MB/s
          
          if (newProgress >= 100) {
            clearInterval(interval);
            setIsUploading(false);
            setUploadSpeed(0);
            return 100;
          }
          return newProgress;
        });
      }, 300);
    };

    const fileSize = 25.6; // MB
    const uploadedSize = (fileSize * uploadProgress) / 100;

    return (
      <Card className="w-96">
        <CardHeader>
          <CardTitle>File Upload</CardTitle>
          <CardDescription>
            Uploading document.pdf ({fileSize} MB)
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span>Upload Progress</span>
              <span>{Math.round(uploadProgress)}%</span>
            </div>
            <Progress 
              value={uploadProgress}
              aria-label="Upload progress"
              className="w-full bg-opacity-primary-20"
            />
          </div>
          
          <div className="text-xs text-muted-foreground space-y-1">
            <div className="flex justify-between">
              <span>{uploadedSize.toFixed(1)} MB of {fileSize} MB</span>
              <span>{uploadSpeed.toFixed(1)} MB/s</span>
            </div>
            <div>
              {isUploading ? (
                <span>Uploading... {Math.max(0, Math.round((100 - uploadProgress) / 10))} seconds remaining</span>
              ) : uploadProgress === 100 ? (
                <span className="text-green-600">Upload complete!</span>
              ) : (
                <span>Ready to upload</span>
              )}
            </div>
          </div>

          <Button 
            onClick={simulateUpload} 
            disabled={isUploading}
            className="w-full"
          >
            {isUploading ? 'Uploading...' : uploadProgress === 100 ? 'Upload Another' : 'Start Upload'}
          </Button>
        </CardContent>
      </Card>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'File upload progress with size information, speed, and time estimates.'
      }
    }
  }
};

// Multi-step form progress
export const MultiStepProgress: Story = {
  render: () => {
    const [currentStep, setCurrentStep] = React.useState(1);
    const totalSteps = 4;
    const steps = [
      'Personal Information',
      'Contact Details', 
      'Preferences',
      'Review & Submit'
    ];

    const progress = (currentStep / totalSteps) * 100;

    return (
      <Card className="w-96">
        <CardHeader>
          <CardTitle>Account Setup</CardTitle>
          <CardDescription>
            Complete your profile in {totalSteps} easy steps
          </CardDescription>
        </CardHeader>
        <div className="px-6 pb-6 space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span>Step {currentStep} of {totalSteps}</span>
              <span>{Math.round(progress)}% Complete</span>
            </div>
            <Progress value={progress} aria-label={`Account setup progress: Step ${currentStep} of ${totalSteps}`} className="w-full bg-opacity-primary-20" />
          </div>

          <div className="space-y-2">
            <h3 className="font-medium">{steps[currentStep - 1]}</h3>
            <p className="text-sm text-muted-foreground">
              {currentStep === 1 && "Please enter your basic information to get started."}
              {currentStep === 2 && "Add your contact details so we can reach you."}
              {currentStep === 3 && "Set your preferences and notification settings."}
              {currentStep === 4 && "Review your information before submitting."}
            </p>
          </div>

          <div className="flex gap-2">
            <Button 
              variant="outline" 
              onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
              disabled={currentStep === 1}
              className="flex-1"
            >
              Previous
            </Button>
            <Button 
              onClick={() => setCurrentStep(Math.min(totalSteps, currentStep + 1))}
              disabled={currentStep === totalSteps}
              className="flex-1"
            >
              {currentStep === totalSteps ? 'Submit' : 'Next'}
            </Button>
          </div>

          <div className="grid grid-cols-4 gap-1">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`h-1 rounded-full ${
                  index < currentStep 
                    ? 'bg-primary-alt' 
                    : 'bg-opacity-primary-20'
                }`}
              />
            ))}
          </div>
        </div>
      </Card>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Multi-step form progress tracking with step navigation and completion indicators.'
      }
    }
  }
};

// Indeterminate loading states
export const IndeterminateStates: Story = {
  render: () => {
    const [loadingStates, setLoadingStates] = React.useState({
      initializing: true,
      processing: false,
      finalizing: false,
      complete: false,
    });

    const simulateProcess = () => {
      setLoadingStates({
        initializing: true,
        processing: false,
        finalizing: false,
        complete: false,
      });

      setTimeout(() => {
        setLoadingStates(prev => ({ ...prev, initializing: false, processing: true }));
      }, 2000);

      setTimeout(() => {
        setLoadingStates(prev => ({ ...prev, processing: false, finalizing: true }));
      }, 5000);

      setTimeout(() => {
        setLoadingStates(prev => ({ ...prev, finalizing: false, complete: true }));
      }, 7000);
    };

    return (
      <Card className="w-96">
        <CardHeader>
          <CardTitle>Data Processing</CardTitle>
          <CardDescription>
            Processing your request - this may take a few moments
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Initializing...</span>
                {loadingStates.initializing ? (
                  <span className="text-primary-alt">In Progress</span>
                ) : (
                  <span className="text-green-600">Complete</span>
                )}
              </div>
              <Progress 
                value={loadingStates.initializing ? null : 100}
                aria-label="Initializing process"
                className={`w-full bg-opacity-primary-20 ${
                  loadingStates.initializing 
                    ? '[&>div]:animate-pulse [&>div]:bg-gradient-to-r [&>div]:from-transparent [&>div]:via-blue-500 [&>div]:to-transparent' 
                    : ''
                }`}
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Processing data...</span>
                {loadingStates.processing ? (
                  <span className="text-blue-600">In Progress</span>
                ) : loadingStates.initializing ? (
                  <span className="text-muted-foreground">Waiting</span>
                ) : (
                  <span className="text-green-600">Complete</span>
                )}
              </div>
              <Progress 
                value={loadingStates.processing ? null : loadingStates.initializing ? 0 : 100}
                aria-label="Processing data"
                className={`w-full bg-opacity-primary-20${
                  loadingStates.processing 
                    ? '[&>div]:animate-pulse [&>div]:bg-gradient-to-r [&>div]:from-transparent [&>div]:via-blue-500 [&>div]:to-transparent' 
                    : ''
                }`}
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Finalizing...</span>
                {loadingStates.finalizing ? (
                  <span className="text-blue-600">In Progress</span>
                ) : loadingStates.processing || loadingStates.initializing ? (
                  <span className="text-muted-foreground">Waiting</span>
                ) : loadingStates.complete ? (
                  <span className="text-green-600">Complete</span>
                ) : (
                  <span className="text-muted-foreground">Pending</span>
                )}
              </div>
              <Progress 
                value={loadingStates.finalizing ? null : loadingStates.complete ? 100 : 0}
                aria-label="Finalizing process"
                className={`w-full bg-opacity-primary-20 ${
                  loadingStates.finalizing 
                    ? '[&>div]:animate-pulse [&>div]:bg-gradient-to-r [&>div]:from-transparent [&>div]:via-blue-500 [&>div]:to-transparent' 
                    : ''
                }`}
              />
            </div>
          </div>

          <Button 
            onClick={simulateProcess} 
            disabled={loadingStates.initializing || loadingStates.processing || loadingStates.finalizing}
            className="w-full"
          >
            {loadingStates.complete ? 'Process Again' : 'Start Processing'}
          </Button>

          {loadingStates.complete && (
            <div className="p-3 bg-green-50 text-green-800 rounded-md text-sm">
              ✅ Processing completed successfully!
            </div>
          )}
        </CardContent>
      </Card>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Indeterminate progress states for operations where progress cannot be measured accurately.'
      }
    }
  }
};

// Download progress
export const DownloadProgress: Story = {
  render: () => {
    const [downloads, setDownloads] = React.useState([
      { id: 1, name: 'report.pdf', size: 12.3, progress: 0, speed: 0, status: 'ready' },
      { id: 2, name: 'data.csv', size: 45.7, progress: 0, speed: 0, status: 'ready' },
      { id: 3, name: 'presentation.pptx', size: 28.9, progress: 0, speed: 0, status: 'ready' },
    ]);

    const startDownload = (id: number) => {
      setDownloads(prev => prev.map(d => 
        d.id === id ? { ...d, status: 'downloading', progress: 0 } : d
      ));

      const interval = setInterval(() => {
        setDownloads(prev => prev.map(d => {
          if (d.id === id && d.status === 'downloading') {
            const newProgress = Math.min(100, d.progress + Math.random() * 10);
            const newSpeed = Math.random() * 8 + 2; // 2-10 MB/s
            
            if (newProgress >= 100) {
              clearInterval(interval);
              return { ...d, progress: 100, speed: 0, status: 'complete' };
            }
            
            return { ...d, progress: newProgress, speed: newSpeed };
          }
          return d;
        }));
      }, 500);
    };

    return (
      <Card className="w-96">
        <CardHeader>
          <CardTitle>Downloads</CardTitle>
          <CardDescription>
            Download queue with progress tracking
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {downloads.map((download) => (
            <div key={download.id} className="space-y-2 p-3 border rounded-lg">
              <div className="flex items-center justify-between">
                <span className="font-medium text-sm">{download.name}</span>
                <span className="text-xs text-muted-foreground">
                  {download.size} MB
                </span>
              </div>
              
            <Progress 
              value={download.progress}
              aria-label={`Download progress for ${download.name}: ${Math.round(download.progress)}%`}
              className={`w-full bg-opacity-primary-20 ${
                download.status === 'complete' 
                  ? 'bg-green-100 [&>*]:bg-green-500' 
                  : download.status === 'downloading'
                  ? 'bg-blue-100 [&>*]:bg-blue-500'
                  : ''
              }`}
            />              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>
                  {download.status === 'ready' && 'Ready to download'}
                  {download.status === 'downloading' && `${download.speed.toFixed(1)} MB/s`}
                  {download.status === 'complete' && 'Download complete'}
                </span>
                <span>{Math.round(download.progress)}%</span>
              </div>
              
              <Button 
                size="sm" 
                variant={download.status === 'complete' ? 'outline' : 'default'}
                onClick={() => startDownload(download.id)}
                disabled={download.status === 'downloading'}
                className="w-full"
              >
                {download.status === 'ready' && 'Download'}
                {download.status === 'downloading' && 'Downloading...'}
                {download.status === 'complete' && 'Download Again'}
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Download progress indicators with file information, speed tracking, and queue management.'
      }
    }
  }
};

// Different sizes
export const Sizes: Story = {
  render: () => (
    <div className="w-80 space-y-6">
      <div className="space-y-2">
        <Label>Small (6px)</Label>
        <Progress value={45} aria-label="Progress: 45% (small size)" className="h-1.5 bg-opacity-primary-20" />
      </div>

      <div className="space-y-2">
        <Label>Medium - Default (8px)</Label>
        <Progress value={45} aria-label="Progress: 45% (medium size)" className="h-2 bg-opacity-primary-20" />
      </div>

      <div className="space-y-2">
        <Label>Large (12px)</Label>
        <Progress value={45} aria-label="Progress: 45% (large size)" className="h-3 bg-opacity-primary-20" />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Progress bars in different sizes: Small (6px), Medium (8px - default), Large (12px), and Extra Large (24px).'
      },
      source: {
        code: `import { Progress } from "@/components/ui/progress";
import { Label } from "@/components/ui/label";

export default function ProgressSizes() {
  return (
    <div className="w-80 space-y-6">
      <div className="space-y-2">
        <Label>Small (6px)</Label>
        <Progress value={45} className="h-1.5" />
      </div>

      <div className="space-y-2">
        <Label>Medium - Default (8px)</Label>
        <Progress value={45} className="h-2" />
      </div>

      <div className="space-y-2">
        <Label>Large (12px)</Label>
        <Progress value={45} className="h-3" />
      </div>
  );
}`
      }
    }
  }
};

// Different variants
export const Variants: Story = {
  render: () => (
    <div className="w-80 space-y-6">
      <div className="space-y-2">
        <Label>Default</Label>
        <div className="w-full relative h-2 overflow-hidden rounded-full bg-opacity-primary-20" >
          <div className="h-full w-full flex-1 transition-all bg-primary-alt" style={{ transform: 'translateX(-40%)'}} />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Success</Label>
        <div className="w-full relative h-2 overflow-hidden rounded-full bg-opacity-primary-20">
          <div className="h-full w-full flex-1 transition-all" style={{ transform: 'translateX(0%)', backgroundColor: 'rgb(34 197 94)' }} />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Warning</Label>
        <div className="w-full relative h-2 overflow-hidden rounded-full bg-opacity-primary-20">
          <div className="h-full w-full flex-1 transition-all" style={{ transform: 'translateX(-25%)', backgroundColor: 'rgb(234 179 8)' }} />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Destructive</Label>
        <div className="w-full relative h-2 overflow-hidden rounded-full bg-opacity-primary-20">
          <div className="h-full w-full flex-1 transition-all" style={{ transform: 'translateX(-70%)', backgroundColor: 'rgb(239 68 68)' }} />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Custom Gradient</Label>
        <div className="w-full relative h-2 overflow-hidden rounded-full bg-opacity-primary-20">
          <div className="h-full w-full flex-1 transition-all" style={{ 
            transform: 'translateX(-20%)', 
            background: 'linear-gradient(to right, rgb(147 51 234), rgb(236 72 153))'
          }} />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Progress bars with different color variants and custom styling.'
      }
    }
  }
};

// Animated progress
export const AnimatedProgress: Story = {
  render: () => {
    const [progress, setProgress] = React.useState(0);
    const [isRunning, setIsRunning] = React.useState(false);

    const startAnimation = () => {
      setIsRunning(true);
      setProgress(0);
      
      const interval = setInterval(() => {
        setProgress(prev => {
          const newProgress = prev + 2;
          if (newProgress >= 100) {
            clearInterval(interval);
            setIsRunning(false);
            return 100;
          }
          return newProgress;
        });
      }, 100);
    };

    const resetProgress = () => {
      setProgress(0);
      setIsRunning(false);
    };

    return (
      <div className="w-80 space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label>Animated Progress</Label>
            <span className="text-sm text-muted-foreground">{progress}%</span>
          </div>
          <div className="w-full relative h-2 overflow-hidden rounded-full bg-opacity-primary-20">
            <div 
              className="h-full flex-1 transition-all duration-300 ease-out bg-blue-500"
              style={{ width: `${progress}%` }}
              role="progressbar"
              aria-label={`Animated progress: ${progress}%`}
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label>Striped Animation</Label>
          <div className="w-full relative h-2 overflow-hidden rounded-full bg-opacity-primary-20">
            <div 
              className={`h-full flex-1 transition-all duration-300 ease-out ${isRunning ? 'animate-pulse' : ''}`}
              style={{ 
                width: `${progress}%`,
                background: 'repeating-linear-gradient(45deg, #3b82f6 0px, #3b82f6 8px, #1d4ed8 8px, #1d4ed8 16px)',
                backgroundSize: '16px 16px'
              }}
              role="progressbar"
              aria-label={`Striped progress: ${progress}%`}
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label>Pulse Animation</Label>
          <div className="w-full relative h-2 overflow-hidden rounded-full bg-opacity-primary-20">
            <div 
              className={`h-full flex-1 transition-all duration-300 ease-out bg-blue-500 ${isRunning ? 'animate-pulse' : ''}`}
              style={{ width: `${progress}%` }}
              role="progressbar"
              aria-label={`Pulse progress: ${progress}%`}
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
            />
          </div>
        </div>

        <div className="flex gap-2">
          <Button 
            onClick={startAnimation} 
            disabled={isRunning}
            className="flex-1"
          >
            {isRunning ? 'Running...' : 'Start Animation'}
          </Button>
          <Button 
            variant="outline" 
            onClick={resetProgress}
            disabled={isRunning}
            className="flex-1"
          >
            Reset
          </Button>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Animated progress bars with smooth transitions, stripes, and pulse effects.'
      }
    }
  }
};

// Custom value ranges
export const CustomRanges: Story = {
  render: () => {
    const [customValue, setCustomValue] = React.useState(150);
    const maxValue = 500;

    return (
      <div className="w-80 space-y-6">
        <div className="space-y-2">
          <Label>Custom Range (0-500)</Label>
          <Progress 
            value={(customValue / maxValue) * 100}
            aria-label={`Custom range progress: ${customValue} of ${maxValue}`}
            className="w-full bg-opacity-primary-20"
          />
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>{customValue} / {maxValue}</span>
            <span>{Math.round((customValue / maxValue) * 100)}%</span>
          </div>
        </div>

        <div className="space-y-2">
          <Label>Points System (0-10000)</Label>
          <Progress 
            value={35}
            aria-label="Points progress: 3,500 of 10,000 points"
            className="w-full bg-opacity-primary-20"
          />
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>3,500 / 10,000 points</span>
            <span>35%</span>
          </div>
        </div>

        <div className="space-y-2">
          <Label>File Size (MB)</Label>
          <Progress 
            value={67}
            aria-label="File size progress: 67.3 of 100 MB"
            className="w-full bg-opacity-primary-20"
          />
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>67.3 MB / 100 MB</span>
            <span>67%</span>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="custom-value-input">Custom Value Control</Label>
          <Input 
            id="custom-value-input"
            type="number" 
            min="0" 
            max={maxValue}
            value={customValue}
            onChange={(e) => setCustomValue(Number(e.target.value))}
            className="w-full"
          />
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Progress bars with custom value ranges beyond the standard 0-100 scale.'
      }
    }
  }
};