import type { Meta, StoryObj } from '@storybook/react';
import { PaginationWithGoToPage, PaginationCompactWithInput } from "../../../components/extended/pagination-extended";

/**
 * Extended pagination components with additional features like page input and compact layouts.
 * These components are built on top of the base Pagination component and provide enhanced functionality.
 */
const meta = {
  title: "Components/Extended/Pagination Extended",
  component: PaginationWithGoToPage,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof PaginationWithGoToPage>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * Pagination with "Go to Page" input that allows users to jump to a specific page.
 * If the entered page number exceeds the total pages, it navigates to the last page.
 */
export const WithGoToPage: Story = {
  render: () => (
    <PaginationWithGoToPage totalPages={20} />
  ),
};

/**
 * Compact pagination layout with rows per page selector, showing text, and page input.
 * Matches common table pagination patterns. Perfect for data tables and lists.
 */
export const CompactWithPageInput: Story = {
  render: () => (
    <PaginationCompactWithInput 
      totalItems={100}
      itemLabel="products"
    />
  ),
  parameters: {
    layout: "padded",
  },
};

/**
 * Compact pagination with custom initial values.
 */
export const CompactCustomized: Story = {
  render: () => (
    <PaginationCompactWithInput 
      totalItems={250}
      rowsPerPage={25}
      itemLabel="users"
    />
  ),
  parameters: {
    layout: "padded",
  },
};
