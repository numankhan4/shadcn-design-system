'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Alert, AlertDescription, AlertTitle } from '../../../../components/ui/alert';
import { Button } from '../../../../components/ui/Button';
import { Card, CardContent } from '../../../../components/ui/card';
import { Progress } from '../../../../components/ui/progress';
import { CircleX, CloudUpload, ImageIcon, TriangleAlert, XIcon } from '@c4/shad-icons';
import { cn } from '../../../../utils/cn';

interface ImageFile {
    id: string;
    file: File;
    preview: string;
    progress: number;
    status: 'uploading' | 'completed' | 'error';
    error?: string;
}

interface ImageUploadProps {
    maxFiles?: number;
    maxSize?: number;
    accept?: string;
    className?: string;
    onImagesChange?: (images: ImageFile[]) => void;
    onUploadComplete?: (images: ImageFile[]) => void;
    layout?: 'grid' | 'list';
    gridColumns?: number;
    previewSize?: 'sm' | 'md' | 'lg';
    rounded?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
    hoverEffect?: boolean;
}

export default function ImageUpload({
                                        maxFiles = 10,
                                        maxSize = 2 * 1024 * 1024, // 2MB
                                        accept = 'image/*',
                                        className,
                                        onImagesChange,
                                        onUploadComplete,
                                        layout = 'grid',
                                        gridColumns = 4,
                                        previewSize = 'md',
                                        rounded = 'md',
                                        hoverEffect = true,
                                    }: Readonly<ImageUploadProps>) {
    const [images, setImages] = useState<ImageFile[]>([]);
    const [isDragging, setIsDragging] = useState(false);
    const [errors, setErrors] = useState<string[]>([]);
    const [visibleDefaultImages, setVisibleDefaultImages] = useState([
        {
            id: 'default-1',
            src: 'https://images.pexels.com/photos/8474460/pexels-photo-8474460.jpeg',
            alt: 'Product view 1',
        },
        {
            id: 'default-2',
            src: 'https://images.pexels.com/photos/34160487/pexels-photo-34160487.jpeg',
            alt: 'Product view 2',
        },
        {
            id: 'default-3',
            src: 'https://images.pexels.com/photos/17820545/pexels-photo-17820545.jpeg',
            alt: 'Product view 3',
        },
        {
            id: 'default-4',
            src: 'https://images.pexels.com/photos/34175651/pexels-photo-34175651.jpeg',
            alt: 'Product view 4',
        },
    ]);

    const intervalsRef = useRef<NodeJS.Timeout[]>([]);

    // --- Utilities ---
    const formatBytes = (bytes: number): string => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
    };

    const validateFile = useCallback(
        (file: File): string | null => {
            if (!file.type.startsWith('image/')) return 'File must be an image';
            if (file.size > maxSize) return `File size must be less than ${(maxSize / 1024 / 1024).toFixed(1)}MB`;
            if (images.length >= maxFiles) return `Maximum ${maxFiles} files allowed`;
            return null;
        },
        [images.length, maxFiles, maxSize],
    );

    const simulateUpload = useCallback(
        (imageFile: ImageFile) => {
            let progress = 0;
            const interval = setInterval(() => {
                progress += Math.random() * 20;
                if (progress >= 100) {
                    clearInterval(interval);
                    setImages((prev) =>
                        prev.map((img) =>
                            img.id === imageFile.id ? { ...img, progress: 100, status: 'completed' } : img,
                        ),
                    );
                    onUploadComplete?.(
                        images.map((img) =>
                            img.id === imageFile.id ? { ...img, progress: 100, status: 'completed' } : img,
                        ),
                    );
                } else {
                    setImages((prev) => prev.map((img) => (img.id === imageFile.id ? { ...img, progress } : img)));
                }
            }, 100);
            intervalsRef.current.push(interval);
        },
        [images, onUploadComplete],
    );

    useEffect(() => {
        return () => {
            intervalsRef.current.forEach(clearInterval);
        };
    }, []);

    // --- Core Handlers ---
    const addImages = useCallback(
        (files: FileList | File[]) => {
            const newImages: ImageFile[] = [];
            const newErrors: string[] = [];

            Array.from(files).forEach((file) => {
                const error = validateFile(file);
                if (error) {
                    newErrors.push(`${file.name}: ${error}`);
                    return;
                }
                const imageFile: ImageFile = {
                    id: `${Date.now()}-${Math.random()}`,
                    file,
                    preview: URL.createObjectURL(file),
                    progress: 0,
                    status: 'uploading',
                };
                newImages.push(imageFile);
            });

            if (newErrors.length) setErrors((prev) => [...prev, ...newErrors]);
            if (newImages.length) {
                const updated = [...images, ...newImages];
                setImages(updated);
                onImagesChange?.(updated);
                newImages.forEach(simulateUpload);
            }
        },
        [images, onImagesChange, simulateUpload, validateFile],
    );

    const removeImage = useCallback((id: string) => {
        if (id.startsWith('default-')) {
            setVisibleDefaultImages((prev) => prev.filter((img) => img.id !== id));
            return;
        }
        setImages((prev) => {
            const image = prev.find((img) => img.id === id);
            if (image) URL.revokeObjectURL(image.preview);
            return prev.filter((img) => img.id !== id);
        });
    }, []);

    const handleDragEnter = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    }, []);

    const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    }, []);

    const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
    }, []);

    const handleDrop = useCallback(
        (e: React.DragEvent<HTMLDivElement>) => {
            e.preventDefault();
            e.stopPropagation();
            setIsDragging(false);
            if (e.dataTransfer.files.length > 0) addImages(e.dataTransfer.files);
        },
        [addImages],
    );

    const openFileDialog = useCallback(() => {
        const input = document.createElement('input');
        input.type = 'file';
        input.multiple = true;
        input.accept = accept;
        input.onchange = (event: Event) => {
            const target = event.target as HTMLInputElement;
            if (target.files) addImages(target.files);
        };
        input.click();
    }, [accept, addImages]);

    // --- Dynamic Styles ---
    const gridClass =
        layout === 'grid'
            ? `grid grid-cols-${gridColumns} gap-2.5`
            : 'flex flex-col gap-2.5';
    const sizeClass =
        previewSize === 'sm'
            ? 'h-[80px]'
            : previewSize === 'lg'
                ? 'h-[160px]'
                : 'h-[120px]'; // md
    const roundedClass = rounded === 'none' ? '' : `rounded-${rounded}`;

    return (
        <div className={cn('w-full max-w-4xl', className)}>
            {/* Image Grid */}
            <div className="mb-4">
                <div className={cn(gridClass)}>
                    {visibleDefaultImages.map((img) => (
                        <Card
                            key={img.id}
                            className={cn(
                                'relative group aspect-square overflow-hidden bg-accent/50 shadow-none p-0',
                                roundedClass,
                            )}
                        >
                            <img
                                src={img.src}
                                alt={img.alt}
                                className={cn(
                                    'object-cover w-full h-full transition-transform duration-300',
                                    hoverEffect && 'group-hover:scale-105',
                                )}
                            />
                            <Button
                                onClick={() => removeImage(img.id)}
                                variant="outline"
                                size="icon"
                                className="absolute top-2 right-2 size-6 opacity-0 group-hover:opacity-100 rounded-full shadow-sm"
                            >
                                <XIcon className="size-3.5" />
                            </Button>
                        </Card>
                    ))}
                </div>

                {images.length > 0 && (
                    <div className={cn(gridClass, 'mt-4')}>
                        {images.map((img, index) => (
                            <Card
                                key={img.id}
                                className={cn(
                                    'relative group aspect-square overflow-hidden bg-accent/50 shadow-none',
                                    roundedClass,
                                )}
                            >
                                <img
                                    src={img.preview}
                                    alt={`Product view ${index + 1}`}
                                    className={cn(
                                        'object-cover w-full transition-transform duration-300',
                                        sizeClass,
                                        hoverEffect && 'group-hover:scale-105',
                                    )}
                                />
                                <Button
                                    onClick={() => removeImage(img.id)}
                                    variant="outline"
                                    size="icon"
                                    className="absolute top-2 right-2 size-6 opacity-0 group-hover:opacity-100 rounded-full shadow-sm"
                                >
                                    <XIcon className="size-3.5" />
                                </Button>
                            </Card>
                        ))}
                    </div>
                )}
            </div>

            {/* Upload Area */}
            <Card
                className={cn(
                    'border-dashed shadow-none rounded-md transition-colors',
                    isDragging
                        ? 'border-primary bg-primary/5'
                        : 'border-muted-foreground/25 hover:border-muted-foreground/50',
                )}
                onDragEnter={handleDragEnter}
                onDragLeave={handleDragLeave}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
            >
                <CardContent className="text-center">
                    <div className="flex items-center justify-center w-10 h-10 mx-auto mb-3 rounded-full border border-border">
                        <CloudUpload className="size-4" />
                    </div>
                    <h3 className="text-sm font-semibold text-foreground mb-0.5">
                        Choose a file or drag & drop here.
                    </h3>
                    <span className="block mb-3 text-xs font-normal text-secondary-foreground">
            JPEG, PNG, up to {formatBytes(maxSize)}.
          </span>
                    <Button size="sm" variant="default" onClick={openFileDialog}>
                        Browse File
                    </Button>
                </CardContent>
            </Card>

            {/* Upload Progress */}
            {images.length > 0 && (
                <div className="mt-6 space-y-3">
                    {images.map((img) => (
                        <Card key={img.id} className="shadow-none rounded-md">
                            <CardContent className="flex items-center gap-2 p-3">
                                <div className="flex items-center justify-center w-8 h-8 rounded-md border border-border shrink-0">
                                    <ImageIcon className="size-4 text-muted-foreground" />
                                </div>
                                <div className="flex flex-col w-full gap-1.5">
                                    <div className="flex items-center justify-between w-full gap-2.5 -mt-2">
                                        <div className="flex items-center gap-2.5">
                      <span className="text-xs font-medium text-foreground leading-none">
                        {img.file.name}
                      </span>
                                            <span className="text-xs font-normal text-muted-foreground leading-none">
                        {formatBytes(img.file.size)}
                      </span>
                                            {img.status === 'uploading' && (
                                                <p className="text-xs text-muted-foreground">
                                                    Uploading... {Math.round(img.progress)}%
                                                </p>
                                            )}
                                        </div>
                                        <Button
                                            onClick={() => removeImage(img.id)}
                                            variant="ghost"
                                            size="icon"
                                            className="size-6"
                                        >
                                            <CircleX className="size-3.5" />
                                        </Button>
                                    </div>
                                    <Progress
                                        value={img.progress}
                                        className={cn(
                                            'h-1 transition-all duration-300',
                                            '[&>div]:bg-zinc-950 dark:[&>div]:bg-zinc-50',
                                        )}
                                    />
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}

            {/* Error Messages */}
            {errors.length > 0 && (
                <Alert variant="destructive" className="mt-5">
                    <TriangleAlert />
                    <AlertTitle>File upload error(s)</AlertTitle>
                    <AlertDescription>
                        {errors.map((err, index) => (
                            <p key={index} className="last:mb-0">
                                {err}
                            </p>
                        ))}
                    </AlertDescription>
                </Alert>
            )}
        </div>
    );
}
