// upload.stories.tsx

import type {Meta, StoryObj} from '@storybook/react';
import {
    AlertCircleIcon,
    CheckCircle2Icon,
    CircleUserRoundIcon,
    FileIcon,
    PlusIcon,
    User,
    X,
    XIcon,
    ImageIcon
} from '@c4/shad-icons';
import {FileMetadata, FileWithPreview, formatBytes, useFileUpload} from '@c4/reactui/hooks/use-file-upload';
import {Alert, AlertDescription, AlertTitle} from '@c4/reactui/components/ui/alert';
import {Button} from '@c4/reactui/components/ui/Button';
import {cn} from '@c4/reactui/lib/utils';
import ProgressUpload from "./ui/ProgressUpload";
import GalleryUploadStory from "./ui/GalleryUploadStory";
import TableUpload from "./ui/TableUpload";
import ImageUpload from "./ui/ImageUpload";
import SortableImageUpload from "./ui/SortableUpload";

// ------------------------------------------------------
// Example 1: Basic Upload Demo (Existing)
// ------------------------------------------------------

function UploadDemo() {
    const [{files}, {removeFile, openFileDialog, getInputProps}] = useFileUpload({
        accept: 'image/*',
    });

    const previewUrl = files[0]?.preview || null;
    const fileName = files[0]?.file.name || null;

    return (
        <div className="flex flex-col items-center gap-2 p-6 border rounded-md bg-background    ">
            <div className="inline-flex items-center gap-2 align-top">
                <div
                    className="border-input relative flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-md border"
                    aria-label={previewUrl ? 'Preview of uploaded image' : 'Default user avatar'}
                >
                    {previewUrl ? (
                        <img
                            className="size-full object-cover"
                            src={previewUrl}
                            alt="Preview of uploaded image"
                            width={32}
                            height={32}
                        />
                    ) : (
                        <div aria-hidden="true">
                            <ImageIcon className="size-4 text-muted-foreground"/>
                        </div>
                    )}
                </div>
                <div className="relative inline-block">
                    <Button onClick={openFileDialog} aria-haspopup="dialog">
                        {fileName ? 'Change image' : 'Upload image'}
                    </Button>
                    <input {...getInputProps()} className="sr-only" aria-label="Upload image file" tabIndex={-1}/>
                </div>
            </div>

            {fileName ? (
                <div className="inline-flex gap-2 text-xs">
                    <p className="!text-muted-foreground truncate" aria-live="polite">
                        {fileName}
                    </p>
                    <button
                        onClick={() => removeFile(files[0]?.id)}
                        className="cursor-pointer text-destructive font-medium hover:underline"
                        aria-label={`Remove ${fileName}`}
                    >
                        Remove
                    </button>
                </div>
            ) : (
                <div className="inline-flex gap-2 text-xs">
                    <p className="text-muted-foreground truncate" aria-live="polite">
                        No image attached
                    </p>
                </div>
            )}
        </div>
    );
}

// ------------------------------------------------------
// Example 2: Advanced Avatar Upload (New Adapted Component)
// ------------------------------------------------------

function AvatarUploadStory({
                               maxSize = 2 * 1024 * 1024,
                           }: Readonly<{
    maxSize?: number;
}>) {
    const [
        {files, isDragging, errors},
        {removeFile, handleDragEnter, handleDragLeave, handleDragOver, handleDrop, openFileDialog, getInputProps},
    ] = useFileUpload({
        maxFiles: 1,
        multiple: false,
        accept: 'image/*',
        maxSize,
    });

    const currentFile = files[0] as FileWithPreview | undefined;
    const previewUrl = currentFile?.preview || null;

    const handleRemove = () => currentFile && removeFile(currentFile.id);

    return (
        <div className="flex flex-col items-center gap-4">
            <div className="relative">
                <div
                    className={cn(
                        'group/avatar relative h-24 w-24 cursor-pointer overflow-hidden rounded-full border border-dashed transition-colors',
                        isDragging ? 'border-primary bg-primary/5' : 'border-muted-foreground/25 hover:border-muted-foreground/20',
                        previewUrl && 'border-solid',
                    )}
                    onDragEnter={handleDragEnter}
                    onDragLeave={handleDragLeave}
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                    onClick={openFileDialog}
                >
                    <input {...getInputProps()} className="sr-only"/>

                    {previewUrl ? (
                        <img src={previewUrl} alt="Avatar" className="h-full w-full object-cover"/>
                    ) : (
                        <div className="flex h-full w-full items-center justify-center">
                            <User className="size-6 text-muted-foreground"/>
                        </div>
                    )}
                </div>

                {currentFile && (
                    <Button
                        size="icon"
                        variant="outline"
                        onClick={handleRemove}
                        className="size-6 absolute end-0 top-0 rounded-full"
                        aria-label="Remove avatar"
                    >
                        <X className="size-3.5"/>
                    </Button>
                )}
            </div>

            <div className="text-center space-y-0.5">
                <p className="text-sm font-medium text-card-foreground">{currentFile ? 'Avatar uploaded' : 'Upload avatar'}</p>
                <p className="text-xs text-muted-foreground">PNG, JPG up to {formatBytes(maxSize)}</p>
            </div>

            {errors.length > 0 && (
                <Alert variant="destructive" className="mt-5">
                    <AlertCircleIcon/>
                    <AlertTitle>File upload error(s)</AlertTitle>
                    <AlertDescription>
                        {errors.map((error, index) => (
                            <p key={index} className="last:mb-0">
                                {error}
                            </p>
                        ))}
                    </AlertDescription>
                </Alert>
            )}
        </div>
    );
}

// ------------------------------------------------------
// Example 3: Compact Multi-File Upload (New)
// ------------------------------------------------------

function CompactUploadStory({
                                maxFiles = 3,
                                maxSize = 2 * 1024 * 1024,
                                accept = 'image/*',
                                multiple = true,
                            }: Readonly<{
    maxFiles?: number;
    maxSize?: number;
    accept?: string;
    multiple?: boolean;
}>) {
    const [
        {files, isDragging, errors},
        {removeFile, handleDragEnter, handleDragLeave, handleDragOver, handleDrop, openFileDialog, getInputProps},
    ] = useFileUpload({
        maxFiles,
        maxSize,
        accept,
        multiple,
    });

    const isImage = (file: File | FileMetadata) => file.type?.startsWith('image/');

    return (
        <div className="w-full max-w-lg">
            {/* Drag Zone */}
            <div
                className={cn(
                    'flex items-center gap-3 rounded-lg border border-border border-dashed p-4 transition-colors',
                    isDragging
                        ? 'border-primary bg-primary/5'
                        : 'border-muted-foreground/25 hover:border-muted-foreground/50'
                )}
                onDragEnter={handleDragEnter}
                onDragLeave={handleDragLeave}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
            >
                <Button onClick={openFileDialog} size="sm"
                        className={cn(isDragging && 'animate-bounce')}>
                    <PlusIcon className="h-4 w-4"/>
                    Add files
                </Button>

                <input {...getInputProps()} className="sr-only"/>

                {/* Preview Area */}
                <div className="flex flex-1 items-center gap-2">
                    {files.length === 0 ? (
                        <p className="text-sm text-muted-foreground">
                            Drop or select files (max {maxFiles})
                        </p>
                    ) : (
                        files.map(fileItem => (
                            <div key={fileItem.id} className="group shrink-0">
                                {/* File Preview */}
                                <div className="relative">
                                    {isImage(fileItem.file) ? (
                                        <img
                                            src={fileItem.preview}
                                            alt={fileItem.file.name}
                                            className="h-12 w-12 rounded-lg border object-cover"
                                            title={`${fileItem.file.name} (${formatBytes(fileItem.file.size)})`}
                                        />
                                    ) : (
                                        <div
                                            className="flex h-12 w-12 items-center justify-center rounded-lg border bg-muted"
                                            title={`${fileItem.file.name} (${formatBytes(fileItem.file.size)})`}
                                        >
                                            <FileIcon className="h-5 w-5 text-muted-foreground"/>
                                        </div>
                                    )}

                                    {/* Remove Icon */}
                                    <Button
                                        onClick={() => removeFile(fileItem.id)}
                                        variant="destructive"
                                        size="icon"
                                        className="size-5 border-2 border-background absolute -right-2 -top-2 rounded-full opacity-0 transition-opacity group-hover:opacity-100"
                                        aria-label={`Remove ${fileItem.file.name}`}
                                    >
                                        <XIcon className="size-3"/>
                                    </Button>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {files.length > 0 && (
                    <div className="shrink-0 text-xs text-muted-foreground">
                        {files.length}/{maxFiles}
                    </div>
                )}
            </div>

            {/* Errors */}
            {errors.length > 0 && (
                <Alert variant="destructive" className="mt-4">
                    <CheckCircle2Icon/>
                    <AlertTitle>Upload error(s)</AlertTitle>
                    <AlertDescription>
                        {errors.map((err, i) => (
                            <p key={i}>{err}</p>
                        ))}
                    </AlertDescription>
                </Alert>
            )}
        </div>
    );
}


// ------------------------------------------------------
// Storybook Config
// ------------------------------------------------------

const meta: Meta<typeof UploadDemo> = {
    title: 'Components/Hooks/useFileUpload',
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
};

export default meta;

export type Story = StoryObj;

export const Basic: Story = {
    render: () => <UploadDemo/>,
};

export const AvatarUpload: Story = {
    render: () => <AvatarUploadStory/>,
    args: {
        maxSize: 2 * 1024 * 1024,
    },
};

export const CompactUpload: Story = {
    render: () => <CompactUploadStory/>,
    args: {
        maxFiles: 3,
        maxSize: 2 * 1024 * 1024,
        accept: 'image/*',
        multiple: true,
    },
};

export const GalleryUpload: Story = {
    render: args => <GalleryUploadStory {...args} />,

    args: {
        maxFiles: 10,
        maxSize: 5 * 1024 * 1024,
        accept: "image/*",
        multiple: true,
        title: "Upload images to gallery",
        titleClassName: "text-card-foreground",
        subtitle: "Drag and drop images here or click to browse",
        supportText: "PNG, JPG, GIF up to 5MB each",
        showIcon: true,
        showPreviewModal: true,
        showOverlayActions: true,
        showStats: true,
        showDefaultImages: true,
        borderStyle: "dashed",
        buttonVariant: "default",
        buttonSize: "default",
        rounded: true,
        shadow: false,
        width: "lg",
        gridColumns: 4
    },

    argTypes: {
        maxFiles: {control: "number"},
        maxSize: {control: "number"},
        accept: {control: "text"},
        multiple: {control: "boolean"},

        title: {control: "text"},
        subtitle: {control: "text"},
        supportText: {control: "text"},

        showIcon: {control: "boolean"},
        showPreviewModal: {control: "boolean"},
        showOverlayActions: {control: "boolean"},
        showStats: {control: "boolean"},
        showDefaultImages: {control: "boolean"},

        borderStyle: {
            control: "select",
            options: ["dashed", "solid", "dotted"]
        },
        buttonVariant: {
            control: "select",
            options: ["default", "outline", "secondary", "ghost"]
        },
        buttonSize: {
            control: "select",
            options: ["default", "sm", "lg"]
        },
        rounded: {control: "boolean"},
        shadow: {control: "boolean"},

        width: {
            control: "select",
            options: ["full", "md", "lg"]
        },
        gridColumns: {
            control: {type: "range", min: 2, max: 8, step: 1}
        }
    }
};

export const ProgressUploadDemo: Story = {
    render: (args) => <ProgressUpload {...args} />,
    args: {
        simulateUpload: true,
        maxFiles: 5,
        maxSize: 10 * 1024 * 1024,
        multiple: true,
        title: "Upload your files",
        subtitle: "Drag and drop files here or click to browse",
        supportText: "Support for multiple file types up to 10MB each",
        buttonLabel: "Select Files",
        showIcon: true,
        showStats: true,
        showBadges: true,
        showDefaultFiles: true,
        iconSize: 24,
        buttonVariant: "default",
        borderStyle: "dashed",
        rounded: true,
        shadow: false,
        width: "lg",
        errorRate: 0.1,
        progressSpeed: 500,
        autoClearOnComplete: false,
    },
    argTypes: {
        simulateUpload: {
            control: "boolean",
            description: "Simulate upload progress animation"
        },
        maxFiles: {
            control: {type: "number", min: 1, max: 20},
            description: "Maximum number of files allowed"
        },
        maxSize: {
            control: {type: "number", min: 1024, step: 1024},
            description: "Maximum file size in bytes"
        },
        multiple: {
            control: "boolean",
            description: "Allow selecting multiple files"
        },
        title: {control: "text", description: "Main heading text"},
        subtitle: {control: "text", description: "Drag and drop hint"},
        supportText: {control: "text", description: "File type & size guideline"},
        buttonLabel: {control: "text", description: "Button label"},
        showIcon: {control: "boolean", description: "Show upload icon"},
        showStats: {control: "boolean", description: "Show stats section"},
        showBadges: {control: "boolean", description: "Show status badges"},
        showDefaultFiles: {control: "boolean", description: "Show initial demo files"},
        iconSize: {
            control: {type: "range", min: 16, max: 64},
            description: "Upload icon size"
        },
        buttonVariant: {
            control: "select",
            options: ["default", "outline", "secondary"],
            description: "Upload button style variant"
        },
        borderStyle: {
            control: "radio",
            options: ["dashed", "solid"],
            description: "Upload area border style"
        },
        rounded: {control: "boolean", description: "Rounded corners"},
        shadow: {control: "boolean", description: "Drop shadow on container"},
        width: {
            control: "select",
            options: ["full", "md", "lg"],
            description: "Upload container width"
        },
        errorRate: {
            control: {type: "range", min: 0, max: 0.5, step: 0.01},
            description: "Probability of upload failure simulation"
        },
        progressSpeed: {
            control: {type: "number", min: 100, max: 2000},
            description: "Progress update speed (lower = faster)"
        },
        autoClearOnComplete: {
            control: "boolean",
            description: "Auto remove files when upload finished"
        }
    },
    parameters: {
        layout: "centered"
    }
};

export const TableUploadDemo: Story = {
    render: (args) => <TableUpload {...args} />,
    args: {
        simulateUpload: true,
        maxFiles: 5,
        maxSize: 10 * 1024 * 1024,
        multiple: true,
        accept: "*",
        className: "w-full",
    },
    argTypes: {
        simulateUpload: {
            control: "boolean",
            description: "Simulate upload progress animation",
        },
        maxFiles: {
            control: {type: "number", min: 1, max: 20},
            description: "Maximum number of files allowed",
        },
        maxSize: {
            control: {type: "number", min: 1024, step: 1024},
            description: "Maximum file size per file, in bytes",
        },
        multiple: {
            control: "boolean",
            description: "Allow selecting multiple files",
        },
        accept: {
            control: "text",
            description: "Accepted file types (MIME string)",
        },
        className: {
            control: "text",
            description: "Custom Tailwind classes for styling",
        },
        onFilesChange: {
            table: {disable: true},
            description: "Callback when file list updates",
        },
    },
    parameters: {
        layout: "centered",
    },
};

export const ImageUploadDemo: Story = {
    render: (args) => <ImageUpload {...args} />,
    args: {
        maxFiles: 4,
        maxSize: 5 * 1024 * 1024, // 2MB
        accept: 'image/*',
        className: '',
        gridColumns: 4,
        previewSize: "sm",
        rounded: 'lg',
        hoverEffect: true,
        layout: 'grid',
    },
    argTypes: {
        // --- Core functional props ---
        maxFiles: {
            control: {type: 'number', min: 1, max: 50, step: 1},
            description: 'Maximum number of images that can be uploaded',
        },
        maxSize: {
            control: {type: 'number', min: 100000, step: 100000},
            description: 'Maximum file size allowed (in bytes). Default = 2MB',
        },
        accept: {
            control: 'text',
            description: 'Accepted file MIME types, e.g. "image/*" or "image/png, image/jpeg"',
        },
        className: {
            control: 'text',
            description: 'Custom container classes for layout (Tailwind supported)',
        },
        onImagesChange: {
            action: 'images changed',
            description: 'Triggered whenever uploaded images change (add/remove)',
            table: {category: 'Events'},
        },
        onUploadComplete: {
            action: 'upload complete',
            description: 'Triggered when all uploads complete successfully',
            table: {category: 'Events'},
        },

        // --- UI/Design Controls ---
        layout: {
            control: {type: 'radio'},
            options: ['grid', 'list'],
            description: 'Switch between grid and list preview layouts',
            table: {category: 'UI'},
        },
        gridColumns: {
            control: {type: 'range', min: 2, max: 6, step: 1},
            description: 'Number of columns in grid view (applies only when layout = grid)',
            table: {category: 'UI'},
        },
        previewSize: {
            control: {type: 'select'},
            options: ['sm', 'md', 'lg'],
            description: 'Size of image previews (small, medium, large)',
            table: {category: 'UI'},
        },
        rounded: {
            control: {type: 'select'},
            options: ['none', 'sm', 'md', 'lg', 'xl', '2xl', 'full'],
            description: 'Border radius of image cards',
            table: {category: 'UI'},
        },
        hoverEffect: {
            control: {type: 'boolean'},
            description: 'Enable smooth zoom-in hover animation on image previews',
            table: {category: 'UI'},
        },
    },
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                story: `
### 🖼️ Image Upload Demo

A fully interactive **Image Upload Grid** with drag-and-drop, upload simulation, and real-time controls.

#### Features:
- 🖱️ Drag & Drop Uploads
- 🔁 Live Upload Progress
- 🧩 Customizable Grid Layout
- 🌈 Configurable Border Radius
- 🔍 Optional Hover Zoom Effect
- ⚡ Default preview images included

Use this component in product galleries, content upload sections, or admin dashboards.
        `,
            },
        },
    },
};

export const SortableUploadDemo: Story = {
    render: (args) => <SortableImageUpload {...args} />,
    args: {
        maxFiles: 8,
        maxSize: 5 * 1024 * 1024, // 5MB
        accept: "image/*",
        multiple: true,
        layout: "grid",
        gridColumns: 4,
        previewSize: "md",
        rounded: "lg",
        hoverEffect: true,
        showOrderBadge: true,
        enableSorting: true,
        showStats: true,
        showOverlayActions: true,
        showDefaultImages: true,
        borderStyle: "dashed",
        shadow: false,
        width: "lg",
    },
    argTypes: {
        // --- Functional Props ---
        maxFiles: {
            control: {type: "number", min: 1, max: 50, step: 1},
            description: "Maximum number of images allowed to upload",
        },
        maxSize: {
            control: {type: "number", min: 100000, step: 100000},
            description: "Maximum file size allowed (in bytes)",
        },
        accept: {
            control: "text",
            description: "Accepted file MIME types (e.g. image/*)",
        },
        multiple: {
            control: "boolean",
            description: "Allow multiple images to be uploaded",
        },
        onImagesChange: {
            action: "images changed",
            description: "Triggered whenever images are added, removed, or reordered",
            table: {category: "Events"},
        },
        onSortChange: {
            action: "sort changed",
            description: "Triggered when image order is changed via drag and drop",
            table: {category: "Events"},
        },

        // --- UI/Design Controls ---
        layout: {
            control: {type: "radio"},
            options: ["grid", "list"],
            description: "Choose between grid or list view layout",
            table: {category: "UI"},
        },
        gridColumns: {
            control: {type: "range", min: 2, max: 6, step: 1},
            description: "Number of columns in grid view (only applies if layout = grid)",
            table: {category: "UI"},
        },
        previewSize: {
            control: {type: "select"},
            options: ["sm", "md", "lg"],
            description: "Thumbnail size for image previews",
            table: {category: "UI"},
        },
        rounded: {
            control: {type: "select"},
            options: ["none", "sm", "md", "lg", "xl", "2xl", "full"],
            description: "Border radius for image cards",
            table: {category: "UI"},
        },
        hoverEffect: {
            control: "boolean",
            description: "Enable smooth zoom-in hover animation on image previews",
            table: {category: "UI"},
        },
        showOrderBadge: {
            control: "boolean",
            description: "Display small badge showing image order number",
            table: {category: "UI"},
        },
        enableSorting: {
            control: "boolean",
            description: "Allow drag-and-drop sorting of uploaded images",
            table: {category: "UI"},
        },
        showOverlayActions: {
            control: "boolean",
            description: "Show delete/reorder icons on image hover",
            table: {category: "UI"},
        },
        showStats: {
            control: "boolean",
            description: "Display upload stats (file count, size, etc.)",
            table: {category: "UI"},
        },
        showDefaultImages: {
            control: "boolean",
            description: "Show default placeholder images at start",
            table: {category: "UI"},
        },
        borderStyle: {
            control: {type: "select"},
            options: ["dashed", "solid", "dotted"],
            description: "Border style for upload area",
            table: {category: "Style"},
        },
        shadow: {
            control: "boolean",
            description: "Add subtle shadow to each image card",
            table: {category: "Style"},
        },
        width: {
            control: {type: "select"},
            options: ["full", "md", "lg"],
            description: "Overall component width",
            table: {category: "Layout"},
        },
    },
    parameters: {
        layout: "centered",
        docs: {
            description: {},
        },
    },
};
