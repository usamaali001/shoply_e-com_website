"use client";

import { Search, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { categories } from "@/lib/mock-data";

const sortOptions = [
  { value: "default", label: "Featured" },
  { value: "low-high", label: "Price: Low to High" },
  { value: "high-low", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

export function ProductFilters({
  search,
  category,
  sort,
  hasActiveFilters,
  onSearchChange,
  onCategoryChange,
  onSortChange,
  onReset,
}: {
  search: string;
  category: string;
  sort: string;
  hasActiveFilters: boolean;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onSortChange: (value: string) => void;
  onReset: () => void;
}) {
  const controls = (
    <div className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="product-search">Search</Label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            id="product-search"
            placeholder="Search essentials"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Category</Label>
        <div className="flex flex-wrap gap-2">
          {categories.map((item) => (
            <Button
              key={item}
              type="button"
              size="sm"
              variant={category === item ? "default" : "outline"}
              onClick={() => onCategoryChange(item)}
            >
              {item}
            </Button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Label>Sort</Label>
        <Select value={sort} onValueChange={onSortChange}>
          <SelectTrigger className="h-10 w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {sortOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {hasActiveFilters && (
        <Button
          type="button"
          variant="ghost"
          className="w-full justify-center"
          onClick={onReset}
        >
          <X className="h-4 w-4" />
          Reset filters
        </Button>
      )}
    </div>
  );

  return (
    <div className="mb-8">
      <div className="hidden rounded-xl border bg-surface/80 p-4 shadow-soft backdrop-blur md:block">
        <div className="grid items-end gap-4 md:grid-cols-[1fr_1.3fr_220px_auto]">
          <div className="space-y-2">
            <Label htmlFor="desktop-product-search">Search</Label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="desktop-product-search"
                placeholder="Search essentials"
                value={search}
                onChange={(event) => onSearchChange(event.target.value)}
                className="pl-9"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Category</Label>
            <div className="flex flex-wrap gap-2">
              {categories.map((item) => (
                <Button
                  key={item}
                  type="button"
                  size="sm"
                  variant={category === item ? "default" : "outline"}
                  onClick={() => onCategoryChange(item)}
                >
                  {item}
                </Button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Sort</Label>
            <Select value={sort} onValueChange={onSortChange}>
              <SelectTrigger className="h-10 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {sortOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button
            type="button"
            variant="ghost"
            className="h-10"
            disabled={!hasActiveFilters}
            onClick={onReset}
          >
            <X className="h-4 w-4" />
            Reset
          </Button>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 md:hidden">
        <div>
          <p className="text-sm font-medium">Filters</p>
          <p className="text-xs text-muted-foreground">
            Search, category, and sort
          </p>
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" className="bg-surface shadow-sm">
              <SlidersHorizontal className="h-4 w-4" />
              Filter
            </Button>
          </SheetTrigger>
          <SheetContent side="bottom" className="max-h-[85vh] overflow-y-auto">
            <SheetHeader>
              <SheetTitle>Filter products</SheetTitle>
            </SheetHeader>
            <div className="px-4 pb-4">{controls}</div>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
}
