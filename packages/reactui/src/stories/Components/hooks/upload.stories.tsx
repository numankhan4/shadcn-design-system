// upload.stories.tsx

import type {Meta, StoryObj} from '@storybook/react';
import {
    AlertCircleIcon,
    CheckCircle2Icon,
    CircleUserRoundIcon,
    FileIcon, ImageIcon,
    PlusIcon,
    TriangleAlert, Upload,
    User,
    X,
    XIcon, ZoomInIcon
} from 'lucide-react';
import {FileMetadata, FileWithPreview, formatBytes, useFileUpload} from "../../../hooks/use-file-upload";
import {Alert, AlertDescription, AlertTitle, Button} from "../../../components";
import {cn} from "../../../utils/cn";
import {useState} from "react";
import ProgressUpload from "./ui/ProgressUpload";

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
        <div className="flex flex-col items-center gap-2 p-6 border rounded-md bg-white">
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
                            <CircleUserRoundIcon className="opacity-60" size={16}/>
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
                    <p className="text-muted-foreground truncate" aria-live="polite">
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
                <p className="text-sm font-medium">{currentFile ? 'Avatar uploaded' : 'Upload avatar'}</p>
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

    const isImage = (file: File) => file.type.startsWith('image/');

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
// Example 4: Gallery Upload with Preview Modal (New)
// ------------------------------------------------------

function GalleryUploadStory({
                                maxFiles = 10,
                                maxSize = 5 * 1024 * 1024,
                                accept = 'image/*',
                                multiple = true,
                            }: Readonly<{
    maxFiles?: number;
    maxSize?: number;
    accept?: string;
    multiple?: boolean;
}>) {
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    // DEFAULT IMAGES (FileMetadata)
    const defaultImages: FileMetadata[] = [
        {
            id: 'default-1',
            name: 'avatar-1.png',
            size: 44608,
            type: 'image/png',
            url: 'https://reui.io/media/avatars/1.png',
        },
        {
            id: 'default-2',
            name: 'avatar-2.png',
            size: 42144,
            type: 'image/png',
            url: 'https://reui.io/media/avatars/2.png',
        },
    ];

    const [
        {files, isDragging, errors},
        {
            removeFile,
            clearFiles,
            handleDragEnter,
            handleDragLeave,
            handleDragOver,
            handleDrop,
            openFileDialog,
            getInputProps,
        },
    ] = useFileUpload({
        maxFiles,
        maxSize,
        accept,
        multiple,
        initialFiles: defaultImages, // <-- include defaults here
    });

    const isImage = (file: File | FileMetadata) => {
        const type = file instanceof File ? file.type : file.type;
        return type.startsWith('image/');
    };

    const totalSize = files.reduce((acc, f) => acc + f.file.size, 0);

    return (
        <div className="w-full max-w-4xl">
            {/* Upload Area */}
            <div
                className={cn(
                    'relative rounded-lg border border-dashed p-8 text-center transition-colors',
                    isDragging ? 'border-primary bg-primary/5' : 'border-muted-foreground/25 hover:border-muted-foreground/50'
                )}
                onDragEnter={handleDragEnter}
                onDragLeave={handleDragLeave}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
            >
                <input {...getInputProps()} className="sr-only"/>

                <div className="flex flex-col items-center gap-4">
                    <div
                        className={cn('flex h-16 w-16 items-center justify-center rounded-full', isDragging ? 'bg-primary/10' : 'bg-muted')}>
                        <ImageIcon className={cn('h-5 w-5', isDragging ? 'text-primary' : 'text-muted-foreground')}/>
                    </div>

                    <div className="space-y-2">
                        <h3 className="text-lg font-semibold">Upload images to gallery</h3>
                        <p className="text-sm text-muted-foreground">Drag and drop images here or click to browse</p>
                        <p className="text-xs text-muted-foreground">
                            PNG, JPG, GIF up to {formatBytes(maxSize)} each (max {maxFiles} files)
                        </p>
                    </div>

                    <Button onClick={openFileDialog}>
                        <Upload className="h-4 w-4"/>
                        Select images
                    </Button>
                </div>
            </div>

            {/* Gallery Stats */}
            {files.length > 0 && (
                <div className="mt-6 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <h4 className="text-sm font-medium">Gallery ({files.length}/{maxFiles})</h4>
                        <div className="text-xs text-muted-foreground">Total: {formatBytes(totalSize)}</div>
                    </div>
                    <Button onClick={clearFiles} variant="outline" size="sm">
                        Clear all
                    </Button>
                </div>
            )}

            {/* Image Grid */}
            {files.length > 0 && (
                <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                    {files.map((fileItem) => (
                        <div key={fileItem.id} className="group relative aspect-square">
                            {isImage(fileItem.file) && fileItem.preview ? (
                                <img
                                    src={fileItem.preview}
                                    alt={fileItem.file.name}
                                    className="h-full w-full rounded-lg border object-cover transition-transform group-hover:scale-105"
                                />
                            ) : (
                                <div
                                    className="flex h-full w-full items-center justify-center rounded-lg border bg-muted">
                                    <ImageIcon className="h-8 w-8 text-muted-foreground"/>
                                </div>
                            )}

                            {/* Overlay */}
                            <div
                                className="absolute inset-0 flex items-center justify-center gap-2 rounded-lg bg-black/50 opacity-0 transition-opacity group-hover:opacity-100">
                                {fileItem.preview && (
                                    <Button onClick={() => setSelectedImage(fileItem.preview!)} variant="secondary"
                                            size="icon" className="size-7">
                                        <ZoomInIcon className="opacity-100/80"/>
                                    </Button>
                                )}

                                <Button onClick={() => removeFile(fileItem.id)} variant="secondary" size="icon"
                                        className="size-7">
                                    <XIcon className="opacity-100/80"/>
                                </Button>
                            </div>

                            {/* File Info */}
                            <div
                                className="absolute bottom-0 left-0 right-0 rounded-b-lg bg-black/70 p-2 text-white opacity-0 transition-opacity group-hover:opacity-100">
                                <p className="truncate text-xs font-medium">{fileItem.file.name}</p>
                                <p className="text-xs text-gray-300">{formatBytes(fileItem.file.size)}</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Error Messages */}
            {errors.length > 0 && (
                <Alert variant="destructive" className="mt-5">
                    <TriangleAlert/>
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

            {/* Image Preview Modal */}
            {selectedImage && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm transition-all duration-300 p-4"
                    onClick={() => setSelectedImage(null)}
                >
                    <div className="relative max-h-full max-w-full">
                        <img
                            src={selectedImage}
                            alt="Preview"
                            className="max-h-full max-w-full rounded-lg object-contain"
                            onClick={(e) => e.stopPropagation()}
                        />
                        <Button onClick={() => setSelectedImage(null)} variant="secondary" size="icon"
                                className="absolute end-2 top-2 size-7 p-0">
                            <XIcon className="h-4 w-4"/>
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
}

// ------------------------------------------------------
// Example 5: Progress Upload with Status & Simulation (New)
// ------------------------------------------------------

function ProgressUploadStory() {
    return (
        <ProgressUpload
            simulateUpload={true}
            maxFiles={5}
            maxSize={10 * 1024 * 1024}
            multiple={true}
        />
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
    render: () => <GalleryUploadStory/>,
    args: {
        maxFiles: 10,
        maxSize: 5 * 1024 * 1024,
    },
};

export const ProgressUploadDemo: Story = {
    render: () => <ProgressUploadStory />,
};