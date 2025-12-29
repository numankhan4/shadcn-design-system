'use client';

import {useEffect, useState} from 'react';
import {
    formatBytes,
    useFileUpload,
    type FileMetadata,
    type FileWithPreview,
} from '../../../../hooks/use-file-upload';
import {
    Alert,
    AlertDescription,
    AlertTitle,
} from '../../../../components/ui/alert';
import {Badge} from '../../../../components/ui/badge';
import {Button} from '../../../../components/ui/Button';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '../../../../components/ui/table';
import {
    CloudUpload,
    Download,
    FileArchiveIcon,
    FileSpreadsheetIcon,
    FileTextIcon,
    HeadphonesIcon,
    ImageIcon,
    RefreshCwIcon,
    Trash2,
    TriangleAlert,
    Upload,
    VideoIcon,
} from '@c4/shad-icons';
import {cn} from "../../../../../utils/cn";
import {toAbsoluteUrl} from "../../../../lib/helpers";

interface FileUploadItem extends FileWithPreview {
    progress: number;
    status: 'uploading' | 'completed' | 'error';
    error?: string;
}

interface TableUploadProps {
    maxFiles?: number;
    maxSize?: number;
    accept?: string;
    multiple?: boolean;
    className?: string;
    onFilesChange?: (files: FileWithPreview[]) => void;
    simulateUpload?: boolean;
}

export default function TableUpload({
                                        maxFiles = 10,
                                        maxSize = 50 * 1024 * 1024,
                                        accept = '*',
                                        multiple = true,
                                        className,
                                        onFilesChange,
                                        simulateUpload = true,
                                    }: TableUploadProps) {
    // Default example files
    const defaultFiles: FileMetadata[] = [
        {
            id: 'default-doc-1',
            name: 'document.pdf',
            size: 529254,
            type: 'application/pdf',
            url: toAbsoluteUrl('/media/files/document.pdf'),
        },
        {
            id: 'default-doc-2',
            name: 'intro.zip',
            size: 252846,
            type: 'application/zip',
            url: toAbsoluteUrl('/media/files/intro.zip'),
        },
        {
            id: 'default-doc-3',
            name: 'conclusion.xlsx',
            size: 353126,
            type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            url: toAbsoluteUrl('/media/files/conclusion.xlsx'),
        },
        {
            id: 'default-doc-4',
            name: 'package.json',
            size: 697,
            type: 'application/json',
            url: toAbsoluteUrl('/media/files/package.json'),
        },
    ];

    // Default files state
    const defaultUploadFiles: FileUploadItem[] = defaultFiles.map((file) => ({
        id: file.id,
        file: {
            name: file.name,
            size: file.size,
            type: file.type,
        } as File,
        preview: file.url,
        progress: 100,
        status: 'completed' as const,
    }));

    const [uploadFiles, setUploadFiles] =
        useState<FileUploadItem[]>(defaultUploadFiles);

    const [
        {isDragging, errors},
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
        initialFiles: defaultFiles,
        onFilesChange: (newFiles) => {
            const newUploadFiles = newFiles.map((file) => {
                const existing = uploadFiles.find((f) => f.id === file.id);
                if (existing) return {...existing, ...file};
                return {...file, progress: 0, status: 'uploading' as const};
            });
            setUploadFiles(newUploadFiles);
            onFilesChange?.(newFiles);
        },
    });

    // Simulate upload progress
    useEffect(() => {
        if (!simulateUpload) return;
        const timer = setInterval(() => {
            setUploadFiles((prev) =>
                prev.map((file) => {
                    if (file.status !== 'uploading') return file;
                    const increment = Math.random() * 15 + 5;
                    const nextProgress = Math.min(file.progress + increment, 100);
                    if (nextProgress >= 100) {
                        const shouldFail = Math.random() < 0.1;
                        return {
                            ...file,
                            progress: 100,
                            status: shouldFail ? 'error' : 'completed',
                            error: shouldFail ? 'Upload failed. Please retry.' : undefined,
                        };
                    }
                    return {...file, progress: nextProgress};
                }),
            );
        }, 500);
        return () => clearInterval(timer);
    }, [simulateUpload]);

    const removeUploadFile = (id: string) => {
        setUploadFiles((prev) => prev.filter((f) => f.id !== id));
        removeFile(id);
    };

    const retryUpload = (id: string) => {
        setUploadFiles((prev) =>
            prev.map((f) =>
                f.id === id
                    ? {...f, progress: 0, status: 'uploading', error: undefined}
                    : f,
            ),
        );
    };

    const getFileIcon = (file: File | FileMetadata) => {
        const type = file.type;
        if (type.startsWith('image/')) return <ImageIcon className="size-4"/>;
        if (type.startsWith('video/')) return <VideoIcon className="size-4"/>;
        if (type.startsWith('audio/')) return <HeadphonesIcon className="size-4"/>;
        if (type.includes('pdf')) return <FileTextIcon className="size-4"/>;
        if (type.includes('sheet')) return <FileSpreadsheetIcon className="size-4"/>;
        if (type.includes('zip')) return <FileArchiveIcon className="size-4"/>;
        return <FileTextIcon className="size-4"/>;
    };

    const getFileTypeLabel = (file: File | FileMetadata) => {
        const type = file.type;
        if (type.startsWith('image/')) return 'Image';
        if (type.startsWith('video/')) return 'Video';
        if (type.startsWith('audio/')) return 'Audio';
        if (type.includes('pdf')) return 'PDF';
        if (type.includes('sheet')) return 'Excel';
        if (type.includes('zip')) return 'Archive';
        if (type.includes('json')) return 'JSON';
        return 'File';
    };

    return (
        <div className={cn('w-full space-y-4', className)}>
            {/* Upload Dropzone */}
            <div
                className={cn(
                    'relative rounded-lg border border-dashed p-6 bg-card text-center transition-colors sm:w-80 md:w-lg lg:w-lg xl:w-xl',
                    isDragging
                        ? 'border-primary bg-primary/5'
                        : 'border-muted-foreground/25 hover:border-muted-foreground/50',
                )}
                onDragEnter={handleDragEnter}
                onDragLeave={handleDragLeave}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
            >
                <input {...getInputProps()} className="sr-only" aria-label="Upload files"/>
                <div className="flex flex-col items-center gap-4">
                    <div  className={cn("flex h-12 w-12 items-center justify-center rounded-full", isDragging ? "bg-primary/10 duration-150 ease-in" : "bg-secondary duration-150 ease-out")}>
                        <Upload className="h-4 w-4 text-muted-foreground"/>
                    </div>
                    <div className="space-y-2">
                        <p className="text-sm font-medium text-card-foreground">
                            Drop files here or{' '}
                            <button
                                type="button"
                                onClick={openFileDialog}
                                className="cursor-pointer text-primary-alt underline-offset-4 hover:underline"
                            >
                                browse files
                            </button>
                        </p>
                        <p className="text-xs text-muted-foreground">
                            Max size: {formatBytes(maxSize)} • Max files: {maxFiles}
                        </p>
                    </div>
                </div>
            </div>

            {/* Files Table */}
            {uploadFiles.length > 0 && (
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="text-sm font-medium text-foreground">
                            Files ({uploadFiles.length})
                        </h3>
                        <div className="flex gap-2">
                            <Button onClick={openFileDialog} variant="outline" size="sm" className='text-foreground hover:bg-accent-alt dark:hover:bg-accent-alt' >
                                <CloudUpload className="stroke-destructive"/>
                                Add files
                            </Button>
                            <Button onClick={clearFiles} variant="outline" size="sm" className='text-foreground hover:bg-accent-alt dark:hover:bg-accent-alt'>
                                <Trash2 className="stroke-destructive"/>
                                Remove all
                            </Button>
                        </div>
                    </div>

                    <div className="rounded-lg border bg-card">
                        <Table>
                            <TableHeader>
                                <TableRow className="border-b transition-colors [&:has(td):hover]:bg-orange-900 data-[state=selected]:bg-orange-300 text-sm font-medium !text-muted-foreground">
                                    <TableHead className="px-4 text-left rtl:text-right align-middle font-medium !text-muted-foreground [&:has([role=checkbox])]:pe-0 h-9">Name</TableHead>
                                    <TableHead className="px-4 text-left rtl:text-right align-middle font-medium !text-muted-foreground [&:has([role=checkbox])]:pe-0 h-9">Type</TableHead>
                                    <TableHead className="px-4 text-left rtl:text-right align-middle font-medium !text-muted-foreground [&:has([role=checkbox])]:pe-0 h-9">Size</TableHead>
                                    <TableHead className="px-4 rtl:text-right align-middle font-medium !text-muted-foreground [&:has([role=checkbox])]:pe-0 h-9 w-[100px] text-end">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {uploadFiles.map((fileItem) => (
                                    <TableRow key={fileItem.id}>
                                        <TableCell className="py-2 ps-1.5">
                                            <div className="flex items-center gap-1">
                                                <div
                                                    className={cn(
                                                        'size-8 shrink-0 relative flex items-center justify-center text-muted-foreground',
                                                    )}
                                                >
                                                    {fileItem.status === 'uploading' ? (
                                                        <div className="relative">
                                                            <svg className="size-8 -rotate-90" viewBox="0 0 32 32">
                                                                <circle
                                                                    cx="16"
                                                                    cy="16"
                                                                    r="14"
                                                                    fill="none"
                                                                    stroke="currentColor"
                                                                    strokeWidth="2"
                                                                    className="text-muted-foreground"
                                                                />
                                                                {/* Progress circle */}
                                                                <circle
                                                                    cx="16"
                                                                    cy="16"
                                                                    r="14"
                                                                    fill="none"
                                                                    stroke="currentColor"
                                                                    strokeWidth="2"
                                                                    strokeDasharray={`${2 * Math.PI * 14}`}
                                                                    strokeDashoffset={`${2 * Math.PI * 14 * (1 - fileItem.progress / 100)}`}
                                                                    className="text-primary-alt transition-all duration-300"
                                                                    strokeLinecap="round"
                                                                />
                                                            </svg>
                                                            {/* File icon in center */}
                                                            <div
                                                                className="absolute inset-0 flex items-center justify-center">
                                                                {getFileIcon(fileItem.file)}
                                                            </div>
                                                        </div>
                                                    ) : (
                                                        <div className="not-[]:size-8 flex items-center justify-center">
                                                            {getFileIcon(fileItem.file)}
                                                        </div>
                                                    )}
                                                </div>
                                                <p className="flex items-center gap-1 truncate text-sm font-medium">
                                                    {fileItem.file.name}
                                                    {fileItem.status === 'error' && (
                                                        <Badge variant="destructive">
                                                            Error
                                                        </Badge>
                                                    )}
                                                </p>
                                            </div>
                                        </TableCell>
                                        <TableCell className="py-2">
                                            <Badge className="text-xs bg-accent text-primary-alt">
                                                {getFileTypeLabel(fileItem.file)}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="py-2 text-sm font-normal text-muted-foreground">
                                            {formatBytes(fileItem.file.size)}
                                        </TableCell>
                                        <TableCell className="py-2 pe-1">
                                            <div className="flex items-center gap-1">
                                                {fileItem.preview && (
                                                    <Button variant={'link'} size="icon" className="cursor-pointer group focus-visible:outline-hidden inline-flex items-center justify-center has-data-[arrow=true]:justify-between whitespace-nowrap text-sm font-medium ring-offset-background transition-[color,box-shadow] disabled:pointer-events-none disabled:opacity-60 [&_svg]:shrink-0 text-muted-foreground hover:text-foreground data-[state=open]:text-foreground shrink-0 rounded-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 p-0 [&_svg:not([class*=size-])]:size-4 size-8" asChild>
                                                        <a href={fileItem.preview} target="_blank" aria-label={`Download ${fileItem.file.name}`}>
                                                            <Download className="size-4.5 text-muted-foreground"/>
                                                        </a>
                                                    </Button>
                                                )}
                                                {fileItem.status === 'error' ? (
                                                    <Button
                                                        variant={'link'}
                                                        onClick={() => retryUpload(fileItem.id)}
                                                        size="icon"
                                                        className="size-8 text-destructive/80 hover:text-destructive"
                                                        aria-label={`Retry upload ${fileItem.file.name}`}
                                                    >
                                                        <RefreshCwIcon className="size-4.5 text-destructive" />
                                                    </Button>
                                                ) : (
                                                    <Button
                                                        variant={'link'}
                                                        onClick={() => removeUploadFile(fileItem.id)}
                                                        size="icon"
                                                        className="cursor-pointer group focus-visible:outline-hidden inline-flex items-center justify-center has-data-[arrow=true]:justify-between whitespace-nowrap text-sm font-medium ring-offset-background transition-[color,box-shadow] disabled:pointer-events-none disabled:opacity-60 [&_svg]:shrink-0 text-muted-foreground hover:text-foreground data-[state=open]:text-foreground shrink-0 rounded-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 p-0 [&_svg:not([class*=size-])]:size-4 size-8"
                                                        aria-label={`Remove ${fileItem.file.name}`}
                                                    >
                                                        <Trash2 className="size-4.5 text-muted-foreground"/>
                                                    </Button>
                                                )}
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </div>
            )}

            {/* Error Alert */}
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
