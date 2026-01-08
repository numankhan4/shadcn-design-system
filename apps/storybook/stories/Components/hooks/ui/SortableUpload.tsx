'use client';

import React, {useCallback, useEffect, useRef, useState} from 'react';
import {Alert, AlertDescription, AlertTitle} from '@c4/reactui/components/ui/alert';
import {Button} from '@c4/reactui/components/ui/Button';
import {Card, CardContent} from '@c4/reactui/components/ui/card';
import {Progress} from '@c4/reactui/components/ui/progress';
import {Sortable, SortableItem, SortableItemHandle} from '@c4/reactui/components/ui/sortable';
import {CircleX, CloudUpload, GripVertical, ImageIcon, TriangleAlert, XIcon} from '@c4/shad-icons';
import {toast} from 'sonner';
import {cn} from '@c4/reactui/lib/utils';

interface ImageFile {
    id: string;
    file: File;
    preview: string;
    progress: number;
    status: 'uploading' | 'completed' | 'error';
    error?: string;
}

type SortableImage = {
    id: string;
    src: string;
    alt: string;
    type: 'default' | 'uploaded';
};

interface SortableImageUploadProps {
    maxFiles?: number;
    maxSize?: number;
    accept?: string;
    className?: string;
    gridColumns?: number;
    rounded?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
    hoverEffect?: boolean;

    /** Events */
    onImagesChange?: (images: ImageFile[]) => void;
    onUploadComplete?: (images: ImageFile[]) => void;
    onImagesReorder?: (newOrder: SortableImage[]) => void;
    onImageRemove?: (id: string) => void;
    onError?: (errors: string[]) => void;
}

export default function SortableImageUpload({
                                                maxFiles = 3,
                                                maxSize = 10 * 1024 * 1024, // 10MB
                                                accept = 'image/*',
                                                className,
                                                gridColumns = 3,
                                                rounded = 'md',
                                                hoverEffect = true,
                                                onImagesChange,
                                                onUploadComplete,
                                                onImagesReorder,
                                                onImageRemove,
                                                onError,
                                            }: Readonly<SortableImageUploadProps>) {
    const [images, setImages] = useState<ImageFile[]>([]);
    const [isDragging, setIsDragging] = useState(false);
    const [errors, setErrors] = useState<string[]>([]);
    const [allImages, setAllImages] = useState<SortableImage[]>([
        {id: 'default-1', src: 'https://images.pexels.com/photos/8474460/pexels-photo-8474460.jpeg', alt: 'Product 1', type: 'default'},
        {id: 'default-2', src: 'https://images.pexels.com/photos/34160487/pexels-photo-34160487.jpeg', alt: 'Product 2', type: 'default'},
        {id: 'default-3', src: 'https://images.pexels.com/photos/17820545/pexels-photo-17820545.jpeg', alt: 'Product 3', type: 'default'},
        {id: 'default-4', src: 'https://images.pexels.com/photos/34175651/pexels-photo-34175651.jpeg', alt: 'Product view 4', type: 'default'},
    ]);

    const createSortableImage = useCallback(
        (file: ImageFile): SortableImage => ({
            id: file.id,
            src: file.preview,
            alt: file.file.name,
            type: 'uploaded',
        }),
        [],
    );

    const validateFile = useCallback(
        (file: File): string | null => {
            if (!file.type.startsWith('image/')) return 'File must be an image';
            if (file.size > maxSize) return `File must be under ${(maxSize / 1024 / 1024).toFixed(1)}MB`;
            if (images.length >= maxFiles) return `Maximum ${maxFiles} files allowed`;
            return null;
        },
        [images.length, maxFiles, maxSize],
    );

    const addImages = useCallback(
        (files: FileList | File[]) => {
            const newErrors: string[] = [];
            const newImages: ImageFile[] = [];

            Array.from(files).forEach((file) => {
                const error = validateFile(file);
                if (error) {
                    newErrors.push(`${file.name}: ${error}`);
                    return;
                }
                newImages.push({
                    id: `${Date.now()}-${Math.random()}`,
                    file,
                    preview: URL.createObjectURL(file),
                    progress: 0,
                    status: 'uploading',
                });
            });

            if (newErrors.length) {
                setErrors((prev) => [...prev, ...newErrors]);
                onError?.(newErrors);
            }

            if (newImages.length) {
                setImages((prev) => [...prev, ...newImages]);
                onImagesChange?.([...images, ...newImages]);

                const sortable = newImages.map(createSortableImage);
                setAllImages((prev) => [...prev, ...sortable]);
                newImages.forEach(simulateUpload);
            }
        },
        [images, onImagesChange, onError, createSortableImage, validateFile],
    );

    const simulateUpload = useCallback(
        (image: ImageFile) => {
            let progress = 0;
            const interval = setInterval(() => {
                progress += Math.random() * 20;
                if (progress >= 100) {
                    clearInterval(interval);
                    setImages((prev) =>
                        prev.map((img) => (img.id === image.id ? {...img, progress: 100, status: 'completed'} : img)),
                    );
                    onUploadComplete?.([...images, {...image, progress: 100, status: 'completed'}]);
                } else {
                    setImages((prev) => prev.map((img) => (img.id === image.id ? {...img, progress} : img)));
                }
            }, 120);
        },
        [images, onUploadComplete],
    );

    const removeImage = useCallback(
        (id: string) => {
            setAllImages((prev) => prev.filter((i) => i.id !== id));
            setImages((prev) => {
                const found = prev.find((i) => i.id === id);
                if (found) URL.revokeObjectURL(found.preview);
                return prev.filter((i) => i.id !== id);
            });
            onImageRemove?.(id);
        },
        [onImageRemove],
    );

    const handleDrop = useCallback(
        (e: React.DragEvent<HTMLDivElement>) => {
            e.preventDefault();
            e.stopPropagation();
            setIsDragging(false);
            if (e.dataTransfer.files.length) addImages(e.dataTransfer.files);
        },
        [addImages],
    );

    const openFileDialog = useCallback(() => {
        const input = document.createElement('input');
        input.type = 'file';
        input.multiple = true;
        input.accept = accept;
        input.onchange = (e) => {
            const target = e.target as HTMLInputElement;
            if (target.files) addImages(target.files);
        };
        input.click();
    }, [accept, addImages]);

    const formatBytes = (bytes: number): string => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
    };

    const roundedClass = rounded === 'none' ? '' : `rounded-${rounded}`;
    
    const sortableContainerRef = useRef<HTMLDivElement>(null);

    // Remove interactive attributes from sortable items to fix nested interactive controls issue
    useEffect(() => {
        const container = sortableContainerRef.current;
        if (!container) return;

        const removeSortableInteractiveAttrs = () => {
            const sortableItems = container.querySelectorAll('[data-slot="sortable-item"]');
            sortableItems.forEach((item) => {
                item.removeAttribute('role');
                item.removeAttribute('tabindex');
                item.removeAttribute('aria-roledescription');
                item.removeAttribute('aria-pressed');
                item.removeAttribute('aria-describedby');
            });
        };

        // Remove attributes immediately
        removeSortableInteractiveAttrs();

        // Also observe for changes in case attributes are re-added
        const observer = new MutationObserver(removeSortableInteractiveAttrs);
        observer.observe(container, {
            attributes: true,
            attributeFilter: ['role', 'tabindex', 'aria-roledescription', 'aria-pressed', 'aria-describedby'],
            subtree: true,
        });

        return () => observer.disconnect();
    }, [allImages]);

    return (
        <div className={cn('max-w-lg', className)} ref={sortableContainerRef}>
            <div className="mb-4 text-center text-sm text-muted-foreground">
                Upload up to {maxFiles} images. Drag and drop to reorder.
            </div>

            {/* Sortable Grid */}
            <Sortable
                value={allImages.map((i) => i.id)}
                onValueChange={(newOrder) => {
                    const newSorted = newOrder
                        .map((id) => allImages.find((img) => img.id === id))
                        .filter(Boolean) as SortableImage[];
                    setAllImages(newSorted);
                    onImagesReorder?.(newSorted);
                    toast.success('Images reordered');
                }}
                getItemValue={(i) => i}
                strategy="grid"
                className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-4 gap-2.5`}
            >
                {allImages.map((item) => (
                    <SortableItem 
                        key={item.id} 
                        value={item.id}
                        className="[&[data-slot='sortable-item']]:!pointer-events-none [&[data-slot='sortable-item']]:!outline-none"
                        asChild
                    >
                        <div
                            className={cn(
                                'gap-0 p-0 flex-col text-card-foreground border border-border black/5 flex items-center justify-center rounded-md bg-accent/50 shadow-none shrink-0 relative group pointer-events-auto',
                                roundedClass,
                            )}
                            role="group"
                            aria-label={`${item.alt} image`}
                        >
                            <img
                                src={item.src}
                                alt={item.alt}
                                className={cn(
                                    'h-32  w-full object-cover rounded-md',
                                    hoverEffect && 'group-hover:scale-105',
                                )}
                            />
                            <SortableItemHandle className="absolute top-2 left-2 opacity-0 group-hover:opacity-100" asChild>
                                <Button size="icon" variant="outline" className="size-6 rounded-full" aria-label={`Reorder ${item.alt}`}>
                                    <GripVertical className="size-3.5"/>
                                </Button>
                            </SortableItemHandle>
                            <Button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    removeImage(item.id);
                                }}
                                variant="outline"
                                size="icon"
                                className="absolute top-2 right-2 size-6 opacity-0 group-hover:opacity-100 rounded-full shadow-sm"
                                aria-label={`Remove ${item.alt}`}
                            >
                                <XIcon className="size-3.5"/>
                            </Button>
                        </div>
                    </SortableItem>
                ))}
            </Sortable>

            {/* Upload Area */}
            <Card
                className={cn(
                    'border-dashed shadow-none rounded-md transition-colors mt-6',
                    isDragging ? 'border-primary bg-primary/5' : 'border-muted-foreground/25 hover:border-muted-foreground/50',
                )}
                onDragEnter={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                }}
                onDragLeave={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                }}
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
            >
                <CardContent className="text-center">
                    <div
                        className="flex items-center justify-center w-10 h-10 mx-auto mb-3 rounded-full border border-border">
                        <CloudUpload className="size-4"/>
                    </div>
                    <h3 className="text-sm font-semibold text-card-foreground mb-0.5">Choose a file or drag & drop</h3>
                    <span className="block mb-3 text-xs font-normal text-muted-foreground">
            JPEG, PNG, up to {formatBytes(maxSize)}
          </span>
                    <Button size="sm" onClick={openFileDialog}>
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
                                <div
                                    className="flex items-center justify-center w-8 h-8 rounded-md bg-background border border-border shrink-0">
                                    <ImageIcon className="size-4 text-muted-foreground"/>
                                </div>
                                <div className="flex flex-col w-full gap-1.5">
                                    <div className="flex items-center justify-between w-full gap-2.5 -mt-2">
                                        <div className="flex items-center gap-2.5">
                                            <span
                                                className="text-xs font-medium text-card-foreground leading-none">{img.file.name}</span>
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
                                            aria-label={`Remove ${img.file.name}`}
                                        >
                                            <CircleX className="size-3.5"/>
                                        </Button>
                                    </div>
                                    <Progress
                                        value={img.progress}
                                        className={cn(
                                            'h-1 transition-all duration-300',
                                            '[&>div]:bg-primary-alt dark:[&>div]:bg-primary-alt',
                                        )}
                                    />
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}

            {/* Errors */}
            {errors.length > 0 && (
                <Alert variant="destructive" className="mt-5">
                    <TriangleAlert/>
                    <AlertTitle>File upload error(s)</AlertTitle>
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
