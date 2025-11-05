/**
 * @file Pagination Extended Components
 * @description Extended pagination components with additional features like page input and compact layouts
 * @generated 2025-11-02
 */

"use client";

import * as React from "react";
import {useState} from "react";
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
} from "../ui/pagination";
import {Label} from "../ui/label";
import {SelectContent, SelectItem, SelectTrigger, SelectValue} from "../ui/select";
import {Button} from "../ui/Button";
import {ChevronLeftIcon, ChevronRightIcon} from "@c4/shad-icons";
import {InputEX} from "./input/InputEX";
import {SelectEX} from "./SelectEX";

// ============================================================================
// Types
// ============================================================================

export interface PaginationWithGoToPageProps {
    /** Current active page */
    currentPage?: number;
    /** Total number of pages */
    totalPages?: number;
    /** Callback when page changes */
    onPageChange?: (page: number) => void;
    /** Custom className */
    className?: string;
}

export interface PaginationCompactWithInputProps {
    /** Current active page */
    currentPage?: number;
    /** Rows per page */
    rowsPerPage?: number;
    /** Total number of items */
    totalItems?: number;
    /** Callback when page changes */
    onPageChange?: (page: number) => void;
    /** Callback when rows per page changes */
    onRowsPerPageChange?: (rowsPerPage: number) => void;
    /** Custom className */
    className?: string;
    /** Label for items (e.g., "products", "users", "items") */
    itemLabel?: string;
}

// ============================================================================
// Pagination with Go To Page Component
// ============================================================================

/**
 * Pagination with "Go to Page" input that allows users to jump to a specific page.
 * If the entered page number exceeds the total pages, it navigates to the last page.
 */
export const PaginationWithGoToPage = React.forwardRef<
    HTMLDivElement,
    PaginationWithGoToPageProps
>(
    (
        {
            currentPage: externalCurrentPage,
            totalPages: externalTotalPages = 20,
            onPageChange,
            className,
        },
        ref
    ) => {
        const [internalCurrentPage, setInternalCurrentPage] = useState(1);
        const [pageInput, setPageInput] = useState("");

        const currentPage = externalCurrentPage ?? internalCurrentPage;
        const totalPages = externalTotalPages;

        // Update input when current page changes
        React.useEffect(() => {
            if (!pageInput) {
                setPageInput(currentPage.toString());
            }
        }, [currentPage]);

        const handlePageChange = (page: number) => {
            if (onPageChange) {
                onPageChange(page);
            } else {
                setInternalCurrentPage(page);
            }
        };

        const handleGoToPage = () => {
            const pageNumber = parseInt(pageInput, 10);

            if (isNaN(pageNumber) || pageNumber < 1) {
                // Invalid input - go to first page
                handlePageChange(1);
                setPageInput("1");
            } else if (pageNumber > totalPages) {
                // Exceeds total pages - go to last page
                handlePageChange(totalPages);
                setPageInput(totalPages.toString());
            } else {
                // Valid page number
                handlePageChange(pageNumber);
                setPageInput(pageNumber.toString());
            }
        };

        const handleBlur = () => {
            if (pageInput.trim()) {
                handleGoToPage();
            } else {
                setPageInput(currentPage.toString());
            }
        };

        const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
            if (e.key === "Enter") {
                handleGoToPage();
            }
        };

        const handlePrevious = () => {
            handlePageChange(Math.max(1, currentPage - 1));
        };

        const handleNext = () => {
            handlePageChange(Math.min(totalPages, currentPage + 1));
        };

        const handlePageClick = (page: number) => {
            handlePageChange(page);
        };

        // Generate visible page numbers
        const getVisiblePages = () => {
            const delta = 2;
            const range = [];
            const rangeWithDots: (number | string)[] = [];
            let l: number | undefined;

            for (let i = 1; i <= totalPages; i++) {
                if (
                    i === 1 ||
                    i === totalPages ||
                    (i >= currentPage - delta && i <= currentPage + delta)
                ) {
                    range.push(i);
                }
            }

            for (let i of range) {
                if (l) {
                    if (i - l === 2) {
                        rangeWithDots.push(l + 1);
                    } else if (i - l !== 1) {
                        rangeWithDots.push("...");
                    }
                }
                rangeWithDots.push(i);
                l = i;
            }

            return rangeWithDots;
        };

        const visiblePages = getVisiblePages();

        return (
            <div ref={ref} className={className}>
                <div className="flex flex-col gap-6 items-center">
                    <div className="flex items-center gap-3">
                        <Label htmlFor="page-input" className="text-sm font-medium">
                            Go to page:
                        </Label>
                        <InputEX
                            id="page-input"
                            type="number"
                            min="1"
                            max={totalPages}
                            value={pageInput}
                            onChange={(e) => setPageInput(e.target.value)}
                            onKeyPress={handleKeyPress}
                            onBlur={handleBlur}
                            placeholder={`1-${totalPages}`}
                            className="w-24"
                        />
                        <Button onClick={handleGoToPage} size="sm">
                            Go
                        </Button>
                    </div>

                    <div className="text-sm text-muted-foreground">
                        Page {currentPage} of {totalPages}
                    </div>

                    <Pagination>
                        <PaginationContent>
                            <PaginationItem>
                                <PaginationLink
                                    onClick={handlePrevious}
                                    aria-disabled={currentPage === 1}
                                    className={
                                        currentPage === 1
                                            ? "opacity-50 pointer-events-none"
                                            : "cursor-pointer"
                                    }
                                    aria-label="Go to previous page"
                                >
                                    <ChevronLeftIcon className="h-4 w-4"/>
                                </PaginationLink>
                            </PaginationItem>

                            {visiblePages.map((page, index) => (
                                <PaginationItem key={index}>
                                    {page === "..." ? (
                                        <PaginationEllipsis/>
                                    ) : (
                                        <PaginationLink
                                            onClick={() => handlePageClick(page as number)}
                                            isActive={currentPage === page}
                                            className="cursor-pointer"
                                        >
                                            {page}
                                        </PaginationLink>
                                    )}
                                </PaginationItem>
                            ))}

                            <PaginationItem>
                                <PaginationLink
                                    onClick={handleNext}
                                    aria-disabled={currentPage === totalPages}
                                    className={
                                        currentPage === totalPages
                                            ? "opacity-50 pointer-events-none"
                                            : "cursor-pointer"
                                    }
                                    aria-label="Go to next page"
                                >
                                    <ChevronRightIcon className="h-4 w-4"/>
                                </PaginationLink>
                            </PaginationItem>
                        </PaginationContent>
                    </Pagination>
                </div>
            </div>
        );
    }
);

PaginationWithGoToPage.displayName = "PaginationWithGoToPage";

// ============================================================================
// Compact Pagination with Page Input Component
// ============================================================================

/**
 * Compact pagination layout with rows per page selector, showing text, and page input.
 * Matches common table pagination patterns.
 */
export const PaginationCompactWithInput = React.forwardRef<
    HTMLDivElement,
    PaginationCompactWithInputProps
>(
    (
        {
            currentPage: externalCurrentPage,
            rowsPerPage: externalRowsPerPage,
            totalItems: externalTotalItems = 100,
            onPageChange,
            onRowsPerPageChange,
            className,
            itemLabel = "items",
        },
        ref
    ) => {
        const [internalCurrentPage, setInternalCurrentPage] = useState(1);
        const [internalRowsPerPage, setInternalRowsPerPage] = useState(10);
        const [pageInput, setPageInput] = useState("");

        const currentPage = externalCurrentPage ?? internalCurrentPage;
        const rowsPerPage = externalRowsPerPage ?? internalRowsPerPage;
        const totalItems = externalTotalItems;
        const totalPages = Math.ceil(totalItems / rowsPerPage);

        const startItem = (currentPage - 1) * rowsPerPage + 1;
        const endItem = Math.min(currentPage * rowsPerPage, totalItems);

        const handlePageChange = (page: number) => {
            if (onPageChange) {
                onPageChange(page);
            } else {
                setInternalCurrentPage(page);
            }
        };

        const handleRowsPerPageChangeInternal = (newRowsPerPage: number) => {
            if (onRowsPerPageChange) {
                onRowsPerPageChange(newRowsPerPage);
            } else {
                setInternalRowsPerPage(newRowsPerPage);
            }
            // Reset to page 1 when changing rows per page
            handlePageChange(1);
        };

        const handleGoToPage = () => {
            const pageNumber = parseInt(pageInput, 10);

            if (isNaN(pageNumber) || pageNumber < 1) {
                handlePageChange(1);
            } else if (pageNumber > totalPages) {
                handlePageChange(totalPages);
            } else {
                handlePageChange(pageNumber);
            }

            setPageInput("");
        };

        const handleBlur = () => {
            if (pageInput.trim()) {
                handleGoToPage();
            } else {
                setPageInput("");
            }
        };

        const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
            if (e.key === "Enter") {
                handleGoToPage();
            }
        };

        const handlePrevious = () => {
            handlePageChange(Math.max(1, currentPage - 1));
        };

        const handleNext = () => {
            handlePageChange(Math.min(totalPages, currentPage + 1));
        };

        const handleRowsPerPageChange = (value: string) => {
            const newRowsPerPage = parseInt(value, 10);
            handleRowsPerPageChangeInternal(newRowsPerPage);
        };

        return (
            <div
                ref={ref}
                className={`flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 w-full ${className || ""}`}
            >
                {/* Rows per page */}
                <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground whitespace-nowrap hidden sm:inline">
            Rows per page
          </span>
                    <span className="text-sm text-muted-foreground whitespace-nowrap sm:hidden">
            Rows
          </span>
                    <SelectEX
                        value={rowsPerPage.toString()}
                        onValueChange={handleRowsPerPageChange}
                    >
                        <SelectTrigger className="w-[70px] h-8">
                            <SelectValue placeholder={rowsPerPage.toString()}/>
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="3">3</SelectItem>
                            <SelectItem value="5">5</SelectItem>
                            <SelectItem value="10">10</SelectItem>
                            <SelectItem value="25">25</SelectItem>
                            <SelectItem value="50">50</SelectItem>
                            <SelectItem value="100">100</SelectItem>
                        </SelectContent>
                    </SelectEX>
                </div>

                {/* Showing text */}
                <div className="text-sm text-muted-foreground whitespace-nowrap">
                    <span className="hidden sm:inline">Showing {startItem} to {endItem} of {totalItems} {itemLabel}</span>
                    <span className="sm:hidden">{startItem}-{endItem} of {totalItems}</span>
                </div>

                {/* Pagination controls */}
                <div className="flex items-center gap-2 w-full sm:w-auto justify-center sm:justify-end">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={handlePrevious}
                        disabled={currentPage === 1}
                        className="h-8"
                        aria-label="Previous page"
                    >
                        Previous
                    </Button>

                    <InputEX
                        type="number"
                        min="1"
                        max={totalPages}
                        value={pageInput}
                        onChange={(e) => setPageInput(e.target.value)}
                        onKeyPress={handleKeyPress}
                        onBlur={handleBlur}
                        placeholder={currentPage.toString().padStart(2, "0")}
                        className="w-14 h-8 text-center px-2 text-sm font-medium [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1"
                        aria-label="Go to page"
                    />

                    <Button
                        variant="outline"
                        size="sm"
                        onClick={handleNext}
                        disabled={currentPage === totalPages}
                        className="h-8"
                        aria-label="Next page"
                    >
                        Next
                    </Button>
                </div>
            </div>
        );
    }
);

PaginationCompactWithInput.displayName = "PaginationCompactWithInput";

// ============================================================================
// Exports
// ============================================================================

export {Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationEllipsis};
