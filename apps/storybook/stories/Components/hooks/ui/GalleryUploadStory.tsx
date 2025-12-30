"use client";

import {useState} from "react";
import {
    ImageIcon,
    TriangleAlert,
    Upload as UploadIcon,
    ZoomInIcon,
    XIcon,
} from "@c4/shad-icons";
import {Button} from '@c4/reactui/components/ui/Button';
import {Alert, AlertDescription, AlertTitle} from '@c4/reactui/components/ui/alert';
import {useFileUpload, formatBytes, FileMetadata} from '@c4/reactui/hooks/use-file-upload';
import {cn} from '@c4/reactui/lib/utils';
import { WithClassName } from '../../../../../dist/src/types/index';

type GalleryProps = {
    maxFiles?: number;
    maxSize?: number;
    accept?: string;
    multiple?: boolean;
    titleClassName?: string;
};

export function GalleryUploadStory({
                                       maxFiles = 10,
                                       maxSize = 5 * 1024 * 1024,
                                       accept = "image/*",
                                       multiple = true,
                                       titleClassName = "",
                                   }: Readonly<GalleryProps>) {
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    const defaultImages: FileMetadata[] = [
        {
            id: "default-1",
            name: "avatar-1.png",
            size: 44608,
            type: "image/png",
            url: "https://reui.io/media/avatars/1.png",
        },
        {
            id: "default-2",
            name: "avatar-2.png",
            size: 42144,
            type: "image/png",
            url: "https://reui.io/media/avatars/2.png",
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
        initialFiles: defaultImages,
    });

    const isImage = (file: File | FileMetadata) =>
        (file instanceof File ? file.type : file.type).startsWith("image/");

    const totalSize = files.reduce((acc, f) => acc + f.file.size, 0);

    return (
        <div className="w-full max-w-4xl">

            {/* Upload Dropzone */}
            <div
                className={cn(
                    "rounded-lg border border-dashed p-8 text-center transition-colors bg-card",
                    isDragging ? "border-primary bg-primary/5" : "border-muted-foreground/25 hover:border-muted-foreground/50"
                )}
                onDragEnter={handleDragEnter}
                onDragLeave={handleDragLeave}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
            >
                <input {...getInputProps()} className="sr-only" aria-label="Upload images to gallery"/>

                <div className="flex flex-col items-center gap-4">
                    <div
                        className={cn("flex h-16 w-16 items-center justify-center rounded-full", isDragging ? "bg-primary/10 duration-150 ease-in" : "bg-secondary duration-150 ease-out")}
                    >
                        <ImageIcon className={cn("h-5 w-5", isDragging ? "text-primary" : "text-muted-foreground")}/>
                    </div>

                    <div className="space-y-2">
                        <h3 className={cn("text-md font-semibold", titleClassName)}>Upload images to gallery</h3>
                        <p className="text-sm text-muted-foreground">Drag and drop images here or click to browse</p>
                        <p className="text-xs text-muted-foreground">
                            PNG, JPG, GIF up to {formatBytes(maxSize)} each (max {maxFiles} files)
                        </p>
                    </div>

                    <Button onClick={openFileDialog}>
                        <UploadIcon className="h-4 w-4"/>
                        Select Images
                    </Button>
                </div>
            </div>

            {/* Stats */}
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

            {/* Grid */}
            {files.length > 0 && (
                <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                    {files.map((fileItem) => (
                        <div key={fileItem.id} className="group relative aspect-square">
                            {isImage(fileItem.file) ? (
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

                            <div
                                className="absolute inset-0 flex items-center justify-center gap-2 rounded-lg bg-black/50 opacity-0 transition-opacity group-hover:opacity-100">
                                {fileItem.preview && (
                                    <Button 
                                        variant="secondary" 
                                        size="icon"
                                        onClick={() => setSelectedImage(fileItem.preview!)} 
                                        className="size-7 bg-background text-card-foreground"
                                        aria-label={`Preview ${fileItem.file.name}`}
                                    >
                                        <ZoomInIcon/>
                                    </Button>
                                )}
                                <Button 
                                    variant="secondary" 
                                    size="icon" 
                                    onClick={() => removeFile(fileItem.id)}
                                    className="size-7 bg-background text-card-foreground"
                                    aria-label={`Remove ${fileItem.file.name}`}
                                >
                                    <XIcon/>
                                </Button>
                            </div>
                            {/* File Info */}
                            <div
                                className="absolute bottom-0 left-0 right-0 rounded-b-lg bg-black p-2 text-white opacity-0 transition-opacity group-hover:opacity-100">
                                <p className="truncate text-xs font-medium text-primary-foreground">{fileItem.file.name}</p>
                                <p className="text-xs text-muted-foreground">{formatBytes(fileItem.file.size)}</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Errors */}
            {errors.length > 0 && (
                <Alert variant="destructive" className="mt-5">
                    <TriangleAlert/>
                    <AlertTitle>Upload error(s)</AlertTitle>
                    <AlertDescription>
                        {errors.map((error, index) => (
                            <p key={index}>{error}</p>
                        ))}
                    </AlertDescription>
                </Alert>
            )}

            {/* Modal */}
            {selectedImage && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
                     onClick={() => setSelectedImage(null)}
                >
                    <div className="relative max-h-full max-w-full">
                        <img src={selectedImage} alt="Preview"
                             className="max-h-full max-w-full rounded-lg object-contain"/>
                        <Button
                            variant="secondary"
                            size="icon"
                            className="absolute end-2 top-2 size-7 p-0"
                            onClick={() => setSelectedImage(null)}
                        >
                            <XIcon className="h-4 w-4"/>
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default GalleryUploadStory;
